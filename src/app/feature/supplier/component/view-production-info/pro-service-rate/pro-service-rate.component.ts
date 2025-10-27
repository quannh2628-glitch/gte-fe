import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { ProServiceRateTableColumns } from '../../../config/pro-service-rate.config';
import { PerTestResultModel } from '../../../model/view-performance.model';
import { ProServiceRateModel } from '../../../model/view-product.model';
import { ProServiceRateService } from '../../../service/pro-service-rate.service';

@Component({
  selector: 'app-pro-service-rate',
  templateUrl: './pro-service-rate.component.html',
  styleUrl: './pro-service-rate.component.scss',
  providers: [ProServiceRateService],
})
export class ProServiceRateComponent extends ITableLayoutComponent<ProServiceRateModel> {
  columns: TableColumModel[] = ProServiceRateTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(service: ProServiceRateService, toastService: ToastService, confirmService: ConfirmDialogService) {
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
