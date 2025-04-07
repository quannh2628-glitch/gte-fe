import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessLogModel } from '@model/client/business-log.model';
import { ClientTableModel } from '@model/client/client.model';
import { ProductionHistoryModel } from '@model/client/production-history.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { BusinessLogTableColumns } from '../../../config/business-log.config';

@Component({
  selector: 'app-business-log',
  templateUrl: './business-log.component.html',
  styleUrl: './business-log.component.scss',
})
export class BusinessLogComponent implements OnChanges {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() client?: ClientTableModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...BusinessLogTableColumns];
  data: BusinessLogModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;

  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
  ) {}

  onClose() {
    this.visibleChange.emit(false);
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { client } = changes;
    if (!client || !client.currentValue) return;
    this.getData();
  }

  getData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.clientService.getClientBPHistoryList(this.client!.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.error(res.message);
        return;
      }
      this.data = res.data as ProductionHistoryModel[];
      this.totalRecords = res.total!;
    });
  }
}
