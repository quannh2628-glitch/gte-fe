import { Component, Input, SimpleChanges } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ClientBpCatDiscountRateService } from '@service/client/client-bp-cat-discount-rate.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../../shared/component/itable-layout.component';
import { BusinessCatDiscountRateTableColumns } from '../../../config/business-cat-discount-rate.config';

@Component({
  selector: 'app-business-cat-discount-rate',
  templateUrl: './business-cat-discount-rate.component.html',
  styleUrl: './business-cat-discount-rate.component.scss',
})
export class BusinessCatDiscountRateComponent extends ITableLayoutComponent<BusinessCatDiscountRateModel> {
  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  @Input() client!: ClientTableModel;
  @Input() selected: boolean = false;
  @Input() canEdit: boolean = false;
  columns: TableColumModel[] = [...BusinessCatDiscountRateTableColumns];

  constructor(
    private clientService: ClientService,
    public clientBpCatDiscountRateService: ClientBpCatDiscountRateService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(clientBpCatDiscountRateService, toastService, confirmService);
  }

  getByPage$(param: any): Observable<any> {
    return this.clientBpCatDiscountRateService.getPage({
      clientId: this.client.id,
      ...param,
    });
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): BusinessCatDiscountRateModel {
    return item as BusinessCatDiscountRateModel;
  }

  ngOnChanges(changes: SimpleChanges): void {}

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit() {
    this.showForm = true;
  }
}
