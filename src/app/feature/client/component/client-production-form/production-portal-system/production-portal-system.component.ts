import { Component, Input } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { ProductionPortalSystemModel } from '@model/client/production-portal-system.model';
import { ProductionPortalSystemTableColumns } from '../../../config/production-portal-system.config';

@Component({
  selector: 'app-production-portal-system',
  templateUrl: './production-portal-system.component.html',
  styleUrl: './production-portal-system.component.scss',
})
export class ProductionPortalSystemComponent {
  columns: TableColumModel[] = [...ProductionPortalSystemTableColumns];
  data: ProductionPortalSystemModel[] = [];
  showPortalSystemForm: boolean = false;
  selectedRows?: ProductionPortalSystemModel;
  onAdd() {
    this.showPortalSystemForm = true;
  }
}
