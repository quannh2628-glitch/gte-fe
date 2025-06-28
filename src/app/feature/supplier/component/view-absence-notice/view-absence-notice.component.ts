import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-view-absence-notice',
  templateUrl: './view-absence-notice.component.html',
  styleUrl: './view-absence-notice.component.scss',
})
export class ViewAbsenceNoticeComponent {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
}
