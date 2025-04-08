import { Component, Input, SimpleChanges } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingPortalSystemModel } from '@model/client/invoicing-portal-system.model';
import { ClientService } from '@service/client.service';
import { ClientBpPortalSystemService } from '@service/client/client-bp-portal-system.service';
import { ClientIpPortalSystemService } from '@service/client/client-ip-portal-system.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { BusinessPortalSystemTableColumns } from '../../../config/business-portal-system.config';

@Component({
  selector: 'app-business-portal-system',
  templateUrl: './business-portal-system.component.html',
  styleUrl: './business-portal-system.component.scss',
})
export class BusinessPortalSystemComponent {
  @Input() client!: ClientTableModel;
  columns: TableColumModel[] = [...BusinessPortalSystemTableColumns];
  data: BusinessPortalSystemModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  showForm = false;
  selectedRow?: BusinessPortalSystemModel;
  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    public clientBpPortalSystemService: ClientBpPortalSystemService,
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
    this.clientService.getClientBPPortalSystemList(this.client!.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.error(res.message);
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
    this.confirmService.confirm(
      'Are you sure you want to delete this item?',
      () => {
        this.clientBpPortalSystemService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete portal system successfully');
            this.getData();
            return;
          }
          this.toastService.error(res.message);
        });
      },
      () => {},
    );
  }
}
