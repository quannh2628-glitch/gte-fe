import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessContactModel } from '@model/client/business-contact.model';
import { ClientModel } from '@model/client/client.model';
import { BusinessContactTableColumns } from '../../../config/business-contact.config';

@Component({
  selector: 'app-business-contact-list',
  templateUrl: './business-contact-list.component.html',
  styleUrl: './business-contact-list.component.scss',
})
export class BusinessContactListComponent {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() item?: ClientModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...BusinessContactTableColumns];
  data: BusinessContactModel[] = [];
  onClose() {
    this.visibleChange.emit(false);
  }
}
