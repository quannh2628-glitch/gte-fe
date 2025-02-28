import { AfterContentInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnChanges, OnInit, AfterContentInit {
  @Input() data: any[] = [];
  @Input() columns: TableColumModel[] = [];
  @Input() actionClass = 'w--5';
  @Input() loading = false;
  @Input() pageSize = 10;
  @Input() first = this.pageSize;
  @Input() totalRecords = 0;
  @Input() paging = true;
  @Input() action = true;
  @Input() selection = true;
  @Input() selectedRow: any;

  @Output() onLoad = new EventEmitter();
  @Output() selectedRowChange = new EventEmitter();
  @Output() filter = new EventEmitter();
  columDataType = ColumnType;
  frozenColumns: TableColumModel[] = [];

  constructor() {}

  ngOnInit(): void {}

  onload(event: any) {
    this.onLoad.emit(event);
  }

  ngAfterContentInit(): void {}

  onSelectedRow(row: any) {
    if (!this.selection) {
      return;
    }
    this.selectedRow = row;
    this.selectedRowChange.emit(this.selectedRow);
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { columns } = changes;
    if (columns && columns.currentValue) {
      this.frozenColumns = this.columns.filter((column) => column.frozen);
    }
  }

  get filterTypeEnum() {
    return FilterTypeEnum;
  }

  onFilter(field: any, $event: any) {
    this.filter.emit();
  }
}
