import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ClientTableModel } from '@model/client/client.model';
import { ProductionPortalSystemModel } from '@model/client/production-portal-system.model';
import { ClientService } from '@service/client.service';
import { ClientPpPortalSystemService } from '@service/client/client-pp-portal-system.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { ProductionPortalSystemTableColumns } from '../../../config/production-portal-system.config';

@Component({
  selector: 'app-production-portal-system',
  templateUrl: './production-portal-system.component.html',
  styleUrl: './production-portal-system.component.scss',
})
export class ProductionPortalSystemComponent implements OnChanges {
  @Input() item!: ClientTableModel;
  @Input() selected = false;
  @Input() canEdit = false;
  columns: TableColumModel[] = [...ProductionPortalSystemTableColumns];
  data: ProductionPortalSystemModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  showPortalSystemForm: boolean = false;
  selectedRow?: ProductionPortalSystemModel;
  buttonType = ButtonType;

  constructor(
    private clientService: ClientService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    public clientPPPortalSystemService: ClientPpPortalSystemService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (!item || !item.currentValue) return;
    this.getData();
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showPortalSystemForm = true;
  }

  getData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.clientService.getClientPPPortalSystemList(this.item.id, pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.data = res.data as ProductionPortalSystemModel[];
      this.totalRecords = res.total!;
    });
  }

  protected readonly sizeEnum = SizeEnum;

  onEdit() {
    this.showPortalSystemForm = true;
  }

  onDelete() {
    this.confirmService.confirmDelete()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.clientPPPortalSystemService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete portal system successfully');
            this.getData();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }
}
