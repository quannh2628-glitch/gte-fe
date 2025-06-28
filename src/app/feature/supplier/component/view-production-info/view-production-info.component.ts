import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-view-production-info',
  templateUrl: './view-production-info.component.html',
  styleUrl: './view-production-info.component.scss',
})
export class ViewProductionInfoComponent {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
}
