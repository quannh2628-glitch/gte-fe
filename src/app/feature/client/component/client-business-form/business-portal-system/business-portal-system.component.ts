import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { BusinessPortalSystemTableColumns } from '../../../config/business-portal-system.config';

@Component({
  selector: 'app-business-portal-system',
  templateUrl: './business-portal-system.component.html',
  styleUrl: './business-portal-system.component.scss',
})
export class BusinessPortalSystemComponent {
  columns: TableColumModel[] = [...BusinessPortalSystemTableColumns];
  data: BusinessPortalSystemModel[] = [];
  showForm = false;
  selectedRow?: BusinessPortalSystemModel;

  constructor() {}

  onAdd() {
    this.showForm = true;
  }
}
