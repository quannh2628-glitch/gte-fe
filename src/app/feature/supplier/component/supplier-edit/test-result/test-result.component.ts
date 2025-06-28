import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { TestResultTableColumns } from '../../../config/test-result.config';
import { TestResultTableModel } from '../../../model/test-result-table.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';

@Component({
  selector: 'app-test-result',
  templateUrl: './test-result.component.html',
  styleUrl: './test-result.component.scss',
})
export class TestResultComponent extends ITableLayoutComponent<TestResultTableModel> {
  columns: TableColumModel[] = TestResultTableColumns;
  deleteConfirmMessage = 'Test Result is deleted!';
  deleteSuccessMessage = 'Test Result is deleted!';

  constructor(testResultService: SupplierTestResultService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(testResultService, toastService, confirmService);
  }

  override identify() {
    throw new Error('Method not implemented.');
  }

  override getByPage$(param: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  override toTableModel(item: any, index?: number): TestResultTableModel {
    throw new Error('Method not implemented.');
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }
}
