import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessLogModel } from '@model/client/business-log.model';
import { ClientModel } from '@model/client/client.model';
import { BusinessLogTableColumns } from '../../../config/business-log.config';

@Component({
  selector: 'app-business-log',
  templateUrl: './business-log.component.html',
  styleUrl: './business-log.component.scss',
})
export class BusinessLogComponent {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() item?: ClientModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...BusinessLogTableColumns];
  data: BusinessLogModel[] = [];
  onClose() {
    this.visibleChange.emit(false);
  }
}
