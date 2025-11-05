import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ToastService } from '@service/toast.service';
import { ProductionInfoModel } from '../../model/production-info.model';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-view-production-info',
  templateUrl: './view-production-info.component.html',
  styleUrl: './view-production-info.component.scss',
})
export class ViewProductionInfoComponent implements OnChanges {
  @Input() item!: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  detail: any;
  protected readonly buttonType = ButtonType;
  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.supplierService.productionInfo(this.item!.id).subscribe((res: any) => {
        if (res.succeeded) {
          this.detail = res.data as ProductionInfoModel;
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
