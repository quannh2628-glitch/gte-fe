import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable, of } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { SupplierTestResultService } from '../../../supplier/service/supplier-test-result.service';
import { RequestResultTableModel } from '../../model/request-result.model';

@Component({
  selector: 'app-request-result',
  templateUrl: './request-result.component.html',
  styleUrl: './request-result.component.scss',
})
export class RequestResultComponent extends ITableLayoutComponent<RequestResultTableModel> {
  columns: TableColumModel[] = [];
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';
  constructor(
    protected override service: SupplierTestResultService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
  ) {
    super(service, toastService, confirmService);
  }
  getByPage$(param: any): Observable<any> {
    return of([]);
  }

  identify(): any {}

  toTableModel(item: any, index: number | undefined): RequestResultTableModel {
    return {} as any;
  }
}
