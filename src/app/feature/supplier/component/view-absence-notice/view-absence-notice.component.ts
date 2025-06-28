import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

@Component({
  selector: 'app-view-absence-notice',
  templateUrl: './view-absence-notice.component.html',
  styleUrl: './view-absence-notice.component.scss',
})
export class ViewAbsenceNoticeComponent {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();

  calendarOptions: CalendarOptions = {
    handleWindowResize: true,
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    weekends: false,
    events: [{ title: 'Meeting', start: new Date() }],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay',
    },
  };
}
