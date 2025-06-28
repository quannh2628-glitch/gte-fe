import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { ProServiceRateTableColumns } from '../../../config/pro-service-rate.config';
import { PerTestResultModel } from '../../../model/view-performance.model';
import { ProSelfClaimModel } from '../../../model/view-product.model';
import { ProSelfClaimService } from '../../../service/pro-self-claim.service';

@Component({
  selector: 'app-pro-self-claim',
  templateUrl: './pro-self-claim.component.html',
  styleUrl: './pro-self-claim.component.scss',
  providers: [ProSelfClaimService],
})
export class ProSelfClaimComponent extends ITableLayoutComponent<ProSelfClaimModel> {
  columns: TableColumModel[] = ProServiceRateTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(service: ProSelfClaimService, toastService: ToastService, confirmService: ConfirmDialogService) {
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
