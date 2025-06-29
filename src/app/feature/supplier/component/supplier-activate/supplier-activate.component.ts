import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { SupplierTableModel } from '../../model/supplier-table.model';

@Component({
  selector: 'app-supplier-activate',
  templateUrl: './supplier-activate.component.html',
  styleUrl: './supplier-activate.component.scss',
})
export class SupplierActivateComponent {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  dialogSize = DialogSize;
  actionList = [
    { ...ActBtnSave, label: 'Activate & Send info', command: () => this.onActivate() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  onActivate() {}

  onClose() {
    this.visibleChange.emit(false);
  }
}
