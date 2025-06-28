import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';

@Component({
  selector: 'app-view-performance',
  templateUrl: './view-performance.component.html',
  styleUrl: './view-performance.component.scss',
})
export class ViewPerformanceComponent {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  buttonType = ButtonType;
}
