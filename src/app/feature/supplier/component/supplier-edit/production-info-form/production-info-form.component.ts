import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { ProductionInfoTableModel } from '../../../model/production-info-table.model';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';

@Component({
  selector: 'app-production-info-form',
  templateUrl: './production-info-form.component.html',
  styleUrl: './production-info-form.component.scss',
})
export class ProductionInfoFormComponent extends IFormLayoutComponent<ProductionInfoTableModel> {
  needDetail = true;
  needReload = true;
  createdMessage = 'Production Info is created!';
  updatedMessage = 'Production Info is updated!';

  constructor(
    productionInfoService: SupplierProductionInfoService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(productionInfoService, fb, toastService, confirmService);
  }

  override initForm(): void {
    this.mForm = this.fb.group({});
  }

  override identify(): string | number {
    return 'id';
  }

  override toModel(data: any): ProductionInfoTableModel {
    return data as ProductionInfoTableModel;
  }

  override onGetDetailSuccess(data?: any): void {}

  override onSave(): void {}

  override isChanged(): boolean {
    return true;
  }
}
