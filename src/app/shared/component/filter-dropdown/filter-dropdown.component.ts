import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableColumModel } from '@model/base/table-colum.model';

@Component({
  selector: 'app-filter-dropdown',
  templateUrl: './filter-dropdown.component.html',
  styleUrls: ['./filter-dropdown.component.scss'],
})
export class FilterDropdownComponent implements OnChanges, OnInit {
  @Input() col!: TableColumModel;
  @Output() filter = new EventEmitter();
  checkAll = false;
  textSearch = '';
  displayList: any[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    const { col } = changes;
    if (col && col.currentValue) {
      this.displayList = this.col.filterData;
    }
  }

  ngOnInit(): void {}

  onCheckAll(event: boolean) {
    this.checkAll = !this.checkAll;
    this.col.filterData.forEach((item: any) => {
      item.checked = this.checkAll;
    });
  }

  onSearch(txt: string) {
    this.textSearch = txt;
    this.displayList = this.col.filterData.filter((item: any) => item.key.toLowerCase().includes(this.textSearch.toLowerCase()));
  }

  onClear() {
    this.col.filterData.forEach((item: any) => (item.checked = false));
    this.filter.emit([]);
  }

  onFilter() {
    this.filter.emit(this.displayList.filter((item: any) => item.checked));
  }

  protected readonly buttonType = ButtonType;
}
