import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { FileModel } from '@model/file.model';
import { ToastService } from '@service/toast.service';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { SupplierGeneralInfoModel } from '../../model/supplier-detail.model';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-view-general-info',
  templateUrl: './view-general-info.component.html',
  styleUrl: './view-general-info.component.scss',
})
export class ViewGeneralInfoComponent implements OnChanges {
  @Input() item!: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  detail?: SupplierGeneralInfoModel;
  buttonType = ButtonType;

  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.supplierService.generalInfo(this.item!.id).subscribe((res: any) => {
        if (res.succeeded) {
          this.detail = res.data as SupplierGeneralInfoModel;
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  downloadFile(file: FileModel | undefined) {
    if (!file || !file.id) {
      return;
    }
    this.supplierService.download(file.id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, file.name);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
