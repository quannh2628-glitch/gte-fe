import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { ProductionInfoTableModel } from '../../../model/production-info-table.model';
import { TestResultTableModel } from '../../../model/test-result-table.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';

@Component({
  selector: 'app-test-result-form',
  templateUrl: './test-result-form.component.html',
  styleUrl: './test-result-form.component.scss',
})
export class TestResultFormComponent extends IFormLayoutComponent<TestResultTableModel> {
  needDetail = true;
  needReload = true;
  createdMessage = 'Test Result is created!';
  updatedMessage = 'Test Result is updated!';

  constructor(
    testResultService: SupplierTestResultService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(testResultService, fb, toastService, confirmService);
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
