import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { PerTestResultTableColumns, TestResultTableColumns } from '../../../config/test-result.config';
import { PerformanceTestResultModel } from '../../../model/supplier-detail.model';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { PerTestResultModel } from '../../../model/view-performance.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';

@Component({
  selector: 'app-per-test-result',
  templateUrl: './per-test-result.component.html',
  styleUrl: './per-test-result.component.scss',
  providers: [SupplierTestResultService],
})
export class PerTestResultComponent extends ITableLayoutComponent<PerTestResultModel> {
  @Input() testResult?: PerformanceTestResultModel;
  @Input() supplier!: SupplierTableModel;
  columns: TableColumModel[] = PerTestResultTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(service: SupplierTestResultService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(service, toastService, confirmService);
  }

  override identify() {
    throw new Error('Method not implemented.');
  }

  override getByPage$(param: any): Observable<any> {
    const body = {
      ...param,
      supplierId: this.supplier.id,
    };
    return this.service.getPage(body);
  }

  override toTableModel(item: any, index?: number): PerTestResultModel {
    return item as PerTestResultModel;
  }
}
