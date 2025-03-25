import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessCatDiscountRateModel } from '@model/client/business-cat-discount-rate.model';
import { BusinessPortalSystemTableColumns } from '../../../config/business-portal-system.config';

@Component({
  selector: 'app-business-cat-discount-rate',
  templateUrl: './business-cat-discount-rate.component.html',
  styleUrl: './business-cat-discount-rate.component.scss',
})
export class BusinessCatDiscountRateComponent {
  columns: TableColumModel[] = [...BusinessPortalSystemTableColumns];
  data: BusinessCatDiscountRateModel[] = [];
  showForm = false;
  selectedRow?: BusinessCatDiscountRateModel;

  onAdd() {
    this.showForm = true;
  }
}
