import { AfterContentInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnInit, AfterContentInit {
  @Input() data: any[] = [];
  @Input() columns: TableColumModel[] = [];
  @Input() actionClass = 'w--5';
  @Input() loading = false;
  @Input() pageSize = 10;
  @Input() first = this.pageSize;
  @Input() totalRecords = 0;
  @Input() paging = true;
  @Input() action = true;
  @Input() selectedRow: any;
  columDataType = ColumnType;
  @Output() onLoad = new EventEmitter();
  @Output() selectedRowChange = new EventEmitter();

  constructor() {}

  ngOnInit(): void {}

  onload(event: any) {
    this.onLoad.emit(event);
  }

  ngAfterContentInit(): void {}

  onSelectedRow(row: any) {
    this.selectedRow = row;
    this.selectedRowChange.emit(this.selectedRow);
  }
}
