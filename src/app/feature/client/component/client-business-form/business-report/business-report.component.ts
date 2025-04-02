import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ClientModel, ClientTableModel } from '@model/client/client.model';

@Component({
  selector: 'app-business-report',
  templateUrl: './business-report.component.html',
  styleUrl: './business-report.component.scss',
})
export class BusinessReportComponent {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() item?: ClientTableModel;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  onClose() {
    this.visibleChange.emit(false);
  }
}
