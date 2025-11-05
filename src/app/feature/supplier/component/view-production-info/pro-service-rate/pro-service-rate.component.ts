import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable, of } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { ProServiceRateTableColumns } from '../../../config/pro-service-rate.config';
import { ApprovedServiceAndRateTableModel } from '../../../model/production-info.model';
import { ProServiceRateService } from '../../../service/pro-service-rate.service';

@Component({
  selector: 'app-pro-service-rate',
  templateUrl: './pro-service-rate.component.html',
  styleUrl: './pro-service-rate.component.scss',
  providers: [ProServiceRateService],
})
export class ProServiceRateComponent extends ITableLayoutComponent<ApprovedServiceAndRateTableModel> implements OnChanges {
  @Input() dataList: ApprovedServiceAndRateTableModel[] = [];
  columns: TableColumModel[] = ProServiceRateTableColumns;
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';

  constructor(service: ProServiceRateService, toastService: ToastService, confirmService: ConfirmDialogService) {
    super(service, toastService, confirmService);
  }
  ngOnChanges(changes: SimpleChanges): void {
    const { dataList } = changes;
    if (dataList && dataList.currentValue) {
      this.data = this.dataList;
    }
  }

  override identify() {
    return null;
  }

  override getByPage$(param: any): Observable<any> {
    return of({ success: true, data: this.dataList });
  }

  override toTableModel(item: any, index?: number): ApprovedServiceAndRateTableModel {
    return {
      ...item,
    };
  }
}
