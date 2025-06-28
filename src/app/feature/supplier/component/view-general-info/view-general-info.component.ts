import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-view-general-info',
  templateUrl: './view-general-info.component.html',
  styleUrl: './view-general-info.component.scss',
})
export class ViewGeneralInfoComponent {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
}
