import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingPortalSystemModel } from '@model/client/invoicing-portal-system.model';
import { ClientService } from '@service/client.service';
import { ClientIpPortalSystemService } from '@service/client/client-ip-portal-system.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { InvoicingPortalSystemTableColumns } from '../../../config/invoicing-portal-system.config';

@Component({
  selector: 'app-invoicing-portal-system',
  templateUrl: './invoicing-portal-system.component.html',
  styleUrl: './invoicing-portal-system.component.scss',
})
export class InvoicingPortalSystemComponent implements OnChanges {
  @Input() client!: ClientTableModel;
  @Input() selected = false;
  @Input() canEdit = false;
  columns: TableColumModel[] = [...InvoicingPortalSystemTableColumns];
  data: InvoicingPortalSystemModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  showForm = false;
  selectedRow?: InvoicingPortalSystemModel;
  buttonType = ButtonType;

  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    public clientIpPortalSystemService: ClientIpPortalSystemService,
  ) {}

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
    this.clientService.getClientIPPortalSystemList(this.client.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.data = res.data as InvoicingPortalSystemModel[];
      this.totalRecords = res.total!;
    });
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showForm = true;
  }

  onEdit() {
    this.showForm = true;
  }

  onDelete() {
    this.confirmService.confirmDelete()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.clientIpPortalSystemService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Portal System is deleted!');
            this.getData();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }
}
