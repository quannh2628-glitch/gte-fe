import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { InvoicingPortalSystemModel } from '@model/client/invoicing-portal-system.model';
import { InvoicingPortalSystemTableColumns } from '../../../config/invoicing-portal-system.config';

@Component({
  selector: 'app-invoicing-portal-system',
  templateUrl: './invoicing-portal-system.component.html',
  styleUrl: './invoicing-portal-system.component.scss',
})
export class InvoicingPortalSystemComponent {
  columns: TableColumModel[] = [...InvoicingPortalSystemTableColumns];
  data: InvoicingPortalSystemModel[] = [];
  showForm = false;
  onAdd() {
    this.showForm = true;
  }
}
