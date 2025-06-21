import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DialogSize } from '@enum/dialog.size';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingHistoryModel } from '@model/client/invoicing-history.model';
import { ProductionHistoryModel } from '@model/client/production-history.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { InvoicingHistoryTableColumns } from '../../../config/invoicing-history.config';

@Component({
  selector: 'app-invoicing-history',
  templateUrl: './invoicing-history.component.html',
  styleUrl: './invoicing-history.component.scss',
})
export class InvoicingHistoryComponent implements OnChanges {
  @Input() visible = false;
  @Input() client?: ClientTableModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  columns: TableColumModel[] = [...InvoicingHistoryTableColumns];
  data: InvoicingHistoryModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  dialogSize = DialogSize;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];

  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
  ) {}

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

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
    this.clientService.getClientIPHistoryList(this.client!.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.data = res.data as ProductionHistoryModel[];
      this.totalRecords = res.total!;
    });
  }
}
