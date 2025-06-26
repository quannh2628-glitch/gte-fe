import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableColumModel } from '@model/base/table-colum.model';

@Component({
  selector: 'app-filter-contains',
  templateUrl: './filter-contains.component.html',
  styleUrls: ['./filter-contains.component.scss'],
})
export class FilterContainsComponent implements OnChanges {
  @Input() textSearch = '';
  @Input() col!: TableColumModel;
  @Output() filter = new EventEmitter();
  buttonType = ButtonType;

  onClear() {
    this.col.filterData = '';
    this.filter.emit(this.textSearch);
  }

  onFilter() {
    this.filter.emit(this.textSearch);
  }

  ngOnChanges(changes: SimpleChanges): void {}
}
