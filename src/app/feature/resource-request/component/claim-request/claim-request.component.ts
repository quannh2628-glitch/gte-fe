import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ResourceRequestTableModel } from '../../model/resource-request.model';

@Component({
  selector: 'app-claim-request',
  templateUrl: './claim-request.component.html',
  styleUrl: './claim-request.component.scss',
})
export class ClaimRequestComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;

  onClose() {}

  onSave() {}
}
