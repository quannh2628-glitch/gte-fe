import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable, of } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { ProServiceRateTableColumns } from '../../../config/pro-service-rate.config';
import { VendorSelfClaimServiceAndRateTableModel } from '../../../model/production-info.model';
import { ProSelfClaimService } from '../../../service/pro-self-claim.service';

@Component({
  selector: 'app-pro-self-claim',
  templateUrl: './pro-self-claim.component.html',
  styleUrl: './pro-self-claim.component.scss',
  providers: [ProSelfClaimService],
})
export class ProSelfClaimComponent extends ITableLayoutComponent<VendorSelfClaimServiceAndRateTableModel> {
  @Input() dataList: VendorSelfClaimServiceAndRateTableModel[] = [];
  columns: TableColumModel[] = ProServiceRateTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(service: ProSelfClaimService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(service, toastService, confirmService);
  }

  override identify() {
    return null;
  }

  override getByPage$(param: any): Observable<any> {
    return of({ success: true, data: this.dataList });
  }

  override toTableModel(item: any, index?: number): VendorSelfClaimServiceAndRateTableModel {
    return {
      ...item,
    };
  }
}
