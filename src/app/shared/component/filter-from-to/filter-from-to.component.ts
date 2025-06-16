import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableColumModel } from '@model/base/table-colum.model';
import dayjs from 'dayjs';
import { DatetimeHelper } from '../../helper/datetime.helper';

@Component({
  selector: 'app-filter-from-to',
  templateUrl: './filter-from-to.component.html',
  styleUrl: './filter-from-to.component.scss',
})
export class FilterFromToComponent implements OnChanges {
  @Input() col!: TableColumModel;
  @Output() filter = new EventEmitter();
  dateRange: any;
  buttonType = ButtonType;
  selected: any;
  dateFrom: any = dayjs(DatetimeHelper.toUTCDate(new Date()));
  dateTo: any = dayjs(DatetimeHelper.toUTCDate(new Date()));
  dateFromStr: string | null = '';
  dateToStr: string | null = '';

  ngOnChanges(changes: SimpleChanges): void {
    const { col } = changes;
    if (col && col.currentValue) {
      if (this.col.filterData?.length > 0) {
        this.dateRange = this.col.filterData || [];
        this.dateFrom = dayjs(DatetimeHelper.toUTCDate(this.dateRange?.[0]));
        this.dateTo = dayjs(DatetimeHelper.toUTCDate(this.dateRange?.[1]));
        this.dateFromStr = DatetimeHelper.dateToDateStr(this.dateFrom.toDate(), DatetimeHelper.DATE_FORMAT, false);
        this.dateToStr = DatetimeHelper.dateToDateStr(this.dateTo.toDate(), DatetimeHelper.DATE_FORMAT, false);
      }
    }
  }

  onFilter() {
    this.col.filterData = this.dateRange;
    this.filter.emit(this.dateRange);
  }

  onClear() {
    this.col.filterData = [];
    this.dateFromStr = null;
    this.dateToStr = null;
    this.dateFrom = dayjs(DatetimeHelper.toUTCDate(new Date()));
    this.dateTo = dayjs(DatetimeHelper.toUTCDate(new Date()));
    this.filter.emit(this.dateRange);
  }

  ngModelChange(event: any) {
    this.dateFromStr = DatetimeHelper.dateToDateStr(event.startDate.toDate(), DatetimeHelper.DATE_FORMAT, true);
    this.dateToStr = DatetimeHelper.dateToDateStr(event.endDate.toDate(), DatetimeHelper.DATE_FORMAT, true);
    this.dateRange = [event.startDate.toDate(), event.endDate.toDate()];
  }
}
