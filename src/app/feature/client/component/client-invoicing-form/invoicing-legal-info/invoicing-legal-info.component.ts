import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingLegalInfoModel, InvoicingLegalInfoTableModel } from '@model/client/invoicing-legal-info.model';
import { ClientService } from '@service/client.service';
import { ClientIpLegalInfoService } from '@service/client/client-ip-legal-info.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { InvoicingLegalInfoTableColumns } from '../../../config/invoicing-legal-info.config';

@Component({
  selector: 'app-invoicing-legal-info',
  templateUrl: './invoicing-legal-info.component.html',
  styleUrl: './invoicing-legal-info.component.scss',
})
export class InvoicingLegalInfoComponent implements OnChanges {
  @Input() client!: ClientTableModel;
  @Input() selected = false;
  columns: TableColumModel[] = [...InvoicingLegalInfoTableColumns];
  data: InvoicingLegalInfoTableModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: InvoicingLegalInfoTableModel;
  buttonType = ButtonType;
  constructor(
    private clientService: ClientService,
    private clientIpLegalInfoService: ClientIpLegalInfoService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {}

  showForm = false;

  onAdd() {
    this.selectedRow = undefined;
    this.showForm = true;
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { client } = changes;
    if (!client || !client.currentValue) return;
    this.getData();
  }

  getData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      this.first = event.first;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.clientService.getClientIPLegalInfoList(this.client!.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.data = res.data as InvoicingLegalInfoTableModel[];
      this.totalRecords = res.total!;
    });
  }

  onEdit() {
    this.showForm = true;
  }

  onDelete() {
    this.confirmService.confirm(
      'Are you sure you want to delete this item?',
      () => {
        this.clientIpLegalInfoService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete legal info successfully');
            this.getData();
            return;
          }
          this.toastService.responseError(res);
        });
      },
      () => {},
    );
  }
}
