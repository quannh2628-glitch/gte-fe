import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessEndClientPriceModel } from '@model/client/business-end-client-price.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { BusinessPortalSystemTableColumns } from '../../../config/business-portal-system.config';

@Component({
  selector: 'app-business-end-client-price',
  templateUrl: './business-end-client-price.component.html',
  styleUrl: './business-end-client-price.component.scss',
})
export class BusinessEndClientPriceComponent {
  columns: TableColumModel[] = [...BusinessPortalSystemTableColumns];
  data: BusinessEndClientPriceModel[] = [];
  showForm = false;
  selectedRow?: BusinessEndClientPriceModel;
  onAdd() {
    this.showForm = true;
  }
}
