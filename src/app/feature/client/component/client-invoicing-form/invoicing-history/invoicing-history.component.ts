import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { InvoicingHistoryModel } from '@model/client/invoicing-history.model';
import { InvoicingHistoryTableColumns } from '../../../config/invoicing-history.config';

@Component({
  selector: 'app-invoicing-history',
  templateUrl: './invoicing-history.component.html',
  styleUrl: './invoicing-history.component.scss'
})
export class InvoicingHistoryComponent {
  @Input() visible = false;
  @Input() item?: BusinessPortalSystemModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  columns: TableColumModel[] = [...InvoicingHistoryTableColumns];
  data: InvoicingHistoryModel[] = [];

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {

  }
}
