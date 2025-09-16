import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ResourceRequestTableModel } from '../../../resource-request/model/resource-request.model';

@Component({
  selector: 'app-new-project-dialog',
  templateUrl: './new-project-dialog.component.html',
  styleUrl: './new-project-dialog.component.scss',
})
export class NewProjectDialogComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;
  @Input() leadId?: string;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  dialogMode = DialogMode;

  onClose() {
    this.visibleChange.emit(false);
  }
}
