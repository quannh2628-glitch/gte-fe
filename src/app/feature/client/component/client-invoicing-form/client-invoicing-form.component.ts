import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { ClientTableModel } from '@model/client/client.model';

@Component({
  selector: 'app-client-invoicing-form',
  templateUrl: './client-invoicing-form.component.html',
  styleUrl: './client-invoicing-form.component.scss',
})
export class ClientInvoicingFormComponent {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Input() formType = FormType.Create;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  showRatingForm = false;
  showLog = false;
  showHistory = false;
  buttonType = ButtonType;
  onAddRating() {
    this.showRatingForm = true;
  }

  onShowLog() {
    this.showLog = true;
  }

  onShowHistory() {
    this.showHistory = true;
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
