import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ResourceRequestTableModel } from '../../model/resource-request.model';

@Component({
  selector: 'app-assign-request',
  templateUrl: './assign-request.component.html',
  styleUrl: './assign-request.component.scss',
})
export class AssignRequestComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;

  onClose() {}

  onSave() {}
}
