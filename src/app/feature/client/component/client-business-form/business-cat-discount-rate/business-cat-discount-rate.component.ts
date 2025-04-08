import { Component, Input, SimpleChanges } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { ClientTableModel } from '@model/client/client.model';
import { InvoicingPortalSystemModel } from '@model/client/invoicing-portal-system.model';
import { ClientService } from '@service/client.service';
import { ClientBpCatDiscountRateService } from '@service/client/client-bp-cat-discount-rate.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { BusinessCatDiscountRateTableColumns } from '../../../config/business-cat-discount-rate.config';
import { BusinessPortalSystemTableColumns } from '../../../config/business-portal-system.config';

@Component({
  selector: 'app-business-cat-discount-rate',
  templateUrl: './business-cat-discount-rate.component.html',
  styleUrl: './business-cat-discount-rate.component.scss',
})
export class BusinessCatDiscountRateComponent {
  @Input() client!: ClientTableModel;
  columns: TableColumModel[] = [...BusinessCatDiscountRateTableColumns];
  data: BusinessCatDiscountRateModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  showForm = false;
  selectedRow?: BusinessCatDiscountRateModel;
  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    public clientBpCatDiscountRateService: ClientBpCatDiscountRateService,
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
    this.clientService.getClientBPCatDiscountRateList(this.client!.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.error(res.message);
        return;
      }
      this.data = res.data as BusinessCatDiscountRateModel[];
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
        this.clientBpCatDiscountRateService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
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
