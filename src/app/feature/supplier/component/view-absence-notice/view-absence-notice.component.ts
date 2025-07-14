import { AfterViewInit, Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, DatesSetArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import { ToastService } from '@service/toast.service';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-view-absence-notice',
  templateUrl: './view-absence-notice.component.html',
  styleUrl: './view-absence-notice.component.scss',
})
export class ViewAbsenceNoticeComponent implements AfterViewInit {
  @Input() item: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @ViewChild('fullCalendar') fullCalendar!: FullCalendarComponent;
  calendarOptions: CalendarOptions = {
    handleWindowResize: true,
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    weekends: false,
    headerToolbar: {
      left: 'today prev,next',
      center: 'title',
      right: '',
    },
    datesSet: this.handleDatesSet.bind(this),
  };
  buttonType = ButtonType;

  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
  ) {}

  ngAfterViewInit(): void {
    const calendarApi = this.fullCalendar.getApi();
    const view = calendarApi.view;
    const start = view.activeStart;
    const end = view.activeEnd;
    this.getData(start, end);
  }

  handleDatesSet(arg: DatesSetArg) {
    this.getData(arg.start, arg.end);
  }

  getData(start: Date, end: Date) {
    this.supplierService.getAbsenceNotice(this.item.id, start, end).subscribe((res: any) => {
      if (res.succeeded) {
        this.calendarOptions.events = res.data;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
