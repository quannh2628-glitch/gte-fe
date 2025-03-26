import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ClientModel } from '@model/client/client.model';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
})
export class ClientFormComponent {
  @Input() visible = false;
  @Input() item?: ClientModel;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  selectedTab = 0;

  onClose() {}

  onSave() {}
}
