import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { DialogSize } from '@enum/dialog.size';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingLogModel } from '@model/client/invoicing-log.model';
import { ProductionHistoryModel } from '@model/client/production-history.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { InvoicingLogTableColumns } from '../../../config/invoicing-log.config';

@Component({
  selector: 'app-invoicing-log',
  templateUrl: './invoicing-log.component.html',
  styleUrl: './invoicing-log.component.scss',
})
export class InvoicingLogComponent implements OnChanges {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() client?: ClientTableModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...InvoicingLogTableColumns];
  data: InvoicingLogModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  dialogSize = DialogSize;

  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { client } = changes;
    if (!client || !client.currentValue) return;
    this.getData();
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  getData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.clientService.getClientIPRatingHistoryList(this.client!.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.data = res.data as InvoicingLogModel[];
      this.totalRecords = res.total!;
    });
  }
}
