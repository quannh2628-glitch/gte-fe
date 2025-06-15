import { Component, Input, SimpleChanges } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ClientBpPortalSystemService } from '@service/client/client-bp-portal-system.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { BusinessPortalSystemTableColumns } from '../../../config/business-portal-system.config';

@Component({
  selector: 'app-business-portal-system',
  templateUrl: './business-portal-system.component.html',
  styleUrl: './business-portal-system.component.scss',
})
export class BusinessPortalSystemComponent extends ITableLayoutComponent<BusinessPortalSystemModel> {
  @Input() client!: ClientTableModel;
  @Input() selected = false;
  @Input() canEdit = false;
  deleteConfirmMessage = 'Are you sure to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  columns: TableColumModel[] = [...BusinessPortalSystemTableColumns];

  constructor(
    private clientService: ClientService,
    public clientBpPortalSystemService: ClientBpPortalSystemService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(clientBpPortalSystemService, toastService, confirmService);
  }

  ngOnChanges(changes: SimpleChanges): void {}

  getByPage$(param: any): Observable<any> {
    return this.clientBpPortalSystemService.getPage({
      clientId: this.client.id,
      ...param,
    });
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): BusinessPortalSystemModel {
    return item as BusinessPortalSystemModel;
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit() {
    this.showForm = true;
  }
}
