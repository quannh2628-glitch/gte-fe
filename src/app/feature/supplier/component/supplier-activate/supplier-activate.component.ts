import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { SupplierDetailModel, SupplierInstantModel } from '../../model/supplier-detail.model';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-supplier-activate',
  templateUrl: './supplier-activate.component.html',
  styleUrl: './supplier-activate.component.scss',
})
export class SupplierActivateComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  dialogSize = DialogSize;
  actionList = [
    { ...ActBtnSave, label: 'Activate & Send info', command: () => this.onActivate() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  detail?: SupplierDetailModel;
  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
  ) {}
  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.supplierService.getById(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as SupplierDetailModel;
        }
      });
    }
  }

  onActivate() {
    this.supplierService.activateAccount(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Account is activated and sent to the Supplier!');
        this.onClose();
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
