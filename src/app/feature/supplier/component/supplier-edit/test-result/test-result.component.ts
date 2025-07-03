import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { TestResultTableColumns } from '../../../config/test-result.config';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { TestResultTableModel } from '../../../model/test-result.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';

@Component({
  selector: 'app-test-result',
  templateUrl: './test-result.component.html',
  styleUrl: './test-result.component.scss',
  providers: [SupplierTestResultService],
})
export class TestResultComponent extends ITableLayoutComponent<TestResultTableModel> {
  @Input() supplier!: SupplierTableModel;
  columns: TableColumModel[] = TestResultTableColumns;
  deleteConfirmMessage = 'Test Result is deleted!';
  deleteSuccessMessage = 'Test Result is deleted!';

  constructor(
    protected testResultService: SupplierTestResultService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
  ) {
    super(testResultService, toastService, confirmService);
  }

  override identify() {
    return this.selectedItem?.id;
  }

  override getByPage$(param: any): Observable<any> {
    const body = {
      ...param,
      supplierId: this.supplier.id,
    };
    return this.testResultService.getPage(body);
  }

  override toTableModel(item: any, index?: number): TestResultTableModel {
    return item as TestResultTableModel;
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit(row: TestResultTableModel) {
    this.selectedItem = row;
    this.showForm = true;
  }
}
