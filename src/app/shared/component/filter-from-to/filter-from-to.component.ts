import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableColumModel } from '@model/base/table-colum.model';
import { DatetimeHelper } from '../../helper/datetime.helper';

@Component({
  selector: 'app-filter-from-to',
  templateUrl: './filter-from-to.component.html',
  styleUrl: './filter-from-to.component.scss',
})
export class FilterFromToComponent {
  @Input() col!: TableColumModel;
  @Output() filter = new EventEmitter();
  dateRange: any[] = [];
  buttonType = ButtonType;
  onFilter() {
    this.col.filterData = this.dateRange;
    this.filter.emit(this.dateRange);
  }

  onClear() {
    this.col.filterData = [];
    this.filter.emit(this.dateRange);
  }

  get dateFormat() {
    return DatetimeHelper.PRIME_DATE_FORMAT;
  }
}
