import { Component } from '@angular/core';
import { TableColumModel } from '@model/base/table-colum.model';
import { InvoicingLegalInfoModel } from '@model/client/invoicing-legal-info.model';
import { InvoicingLegalInfoTableColumns } from '../../../config/invoicing-legal-info.config';

@Component({
  selector: 'app-invoicing-legal-info',
  templateUrl: './invoicing-legal-info.component.html',
  styleUrl: './invoicing-legal-info.component.scss',
})
export class InvoicingLegalInfoComponent {
  columns: TableColumModel[] = [...InvoicingLegalInfoTableColumns];
  data: InvoicingLegalInfoModel[] = [];
  showForm = false;
  onAdd() {
    this.showForm = true;
  }
}
