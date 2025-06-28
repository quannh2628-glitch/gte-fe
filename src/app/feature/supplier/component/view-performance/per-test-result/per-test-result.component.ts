import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { PerformanceTestResultTableColumns } from '../../../config/performance-test-result.config';
import { PerTestResultModel } from '../../../model/view-performance.model';
import { SupplierProductionInfoService } from '../../../service/supplier-production-info.service';

@Component({
  selector: 'app-per-test-result',
  templateUrl: './per-test-result.component.html',
  styleUrl: './per-test-result.component.scss',
})
export class PerTestResultComponent extends ITableLayoutComponent<PerTestResultModel> {
  columns: TableColumModel[] = PerformanceTestResultTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(service: SupplierProductionInfoService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(service, toastService, confirmService);
  }

  override identify() {
    throw new Error('Method not implemented.');
  }

  override getByPage$(param: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  override toTableModel(item: any, index?: number): PerTestResultModel {
    throw new Error('Method not implemented.');
  }
}
