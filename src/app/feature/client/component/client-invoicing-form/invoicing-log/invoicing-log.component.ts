import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { ClientModel } from '@model/client/client.model';
import { InvoicingLogModel } from '@model/client/invoicing-log.model';
import { InvoicingLogTableColumns } from '../../../config/invoicing-log.config';

@Component({
  selector: 'app-invoicing-log',
  templateUrl: './invoicing-log.component.html',
  styleUrl: './invoicing-log.component.scss',
})
export class InvoicingLogComponent {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() item?: ClientModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...InvoicingLogTableColumns];
  data: InvoicingLogModel[] = [];

  onClose() {
    this.visibleChange.emit(false);
  }
}
