import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessEndClientPriceTableModel } from '@model/client/business-end-client-price.model';
import { ClientBusinessModel } from '@model/client/client-business.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientBpProductLineService } from '@service/client/client-bp-product-line.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { BusinessEndClientPriceTableColumns } from '../../../config/business-end-client-price.config';

@Component({
  selector: 'app-business-end-client-price',
  templateUrl: './business-end-client-price.component.html',
  styleUrl: './business-end-client-price.component.scss',
})
export class BusinessEndClientPriceComponent extends ITableLayoutComponent<BusinessEndClientPriceTableModel> {
  @Input() client!: ClientTableModel;
  @Input() detail!: ClientBusinessModel;
  @Input() selected = false;
  @Input() canEdit = false;
  columns: TableColumModel[] = [...BusinessEndClientPriceTableColumns];

  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Item is deleted!';

  constructor(
    private clientBpProductLineService: ClientBpProductLineService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(clientBpProductLineService, toastService, confirmService);
  }

  getByPage$(param: any): Observable<any> {
    return this.clientBpProductLineService.getPage({
      clientId: this.client.id,
      ...param,
    });
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): BusinessEndClientPriceTableModel {
    return item as BusinessEndClientPriceTableModel;
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit() {
    this.showForm = true;
  }
}
