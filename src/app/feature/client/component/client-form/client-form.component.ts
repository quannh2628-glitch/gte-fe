import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.size';
import { ClientTableModel } from '@model/client/client.model';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
})
export class ClientFormComponent {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  dialogSize = DialogSize;
  selectedTab = 1;
}
