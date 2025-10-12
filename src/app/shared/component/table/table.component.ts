import {
  AfterContentInit,
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  QueryList,
  SimpleChanges,
  TemplateRef,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { SizeEnum } from '@enum/size.enum';
import { TableMode } from '@enum/table.enum';
import { TableColumModel } from '@model/base/table-colum.model';
import { LoadingService } from '@service/loading.service';
import { ColumnFilter, Table } from 'primeng/table';
import { delay, of, switchMap } from 'rxjs';
import { AppTemplate } from '../../directive/app-template';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent implements OnChanges, OnInit, AfterContentInit {
  @Input() data: any[] = [];
  @Input() columns: TableColumModel[] = [];
  @Input() actionClass = '';
  loading = true;
  @Input() pageSize = 10;
  @Input() first = this.pageSize;
  @Input() totalRecords = 0;
  @Input() paging = true;
  @Input() action = true;
  @Input() selection = true;
  @Input() selectedRow: any;
  @Input() className = '';
  @Input() tableMode = TableMode.Gray;
  @Output() onLoad = new EventEmitter();
  @Output() selectedRowChange = new EventEmitter();
  @Output() filter = new EventEmitter();
  columDataType = ColumnType;
  frozenColumns: TableColumModel[] = [];

  @ContentChildren(AppTemplate) templates?: QueryList<AppTemplate>;
  @ViewChildren(ColumnFilter) columnFilterList!: QueryList<ColumnFilter>;
  @ViewChild(Table) table!: Table;
  actionTemplate?: TemplateRef<any>;
  footerTemplate?: TemplateRef<any>;
  sizeEnum = SizeEnum;
  pageOptions = [5, 10, 20, 50, 100];
  loading$ = of(true);
  firstLoad = true;

  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading$.pipe(
      switchMap((loading) => {
        return loading ? of(true) : of(false).pipe(delay(500));
      }),
    );
  }

  ngOnInit(): void {}

  onload(event: any) {
    this.onLoad.emit(event);
  }

  ngAfterContentInit(): void {
    this.templates?.forEach((item: AppTemplate) => {
      switch (item.getType()) {
        case 'action':
          this.actionTemplate = item.template;
          break;
        case 'footer':
          this.footerTemplate = item.template;
          break;
      }
    });
  }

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
    const filterInstance = this.columnFilterList.find((cf) => cf.field === field);
    if (filterInstance) {
      filterInstance.hide();
    }
    this.filter.emit();
  }

  isDropdownFilterChecking(col: TableColumModel) {
    if (!col?.filterData) {
      return false;
    }
    return (col?.filterData || []).filter((item: any) => item.checked).map((item: any) => item.value).length !== 0;
  }

  onChangePageSize() {
    if (this.firstLoad) {
      this.firstLoad = false;
      return;
    }
    this.table.onLazyLoad.emit({
      first: this.first,
      rows: this.pageSize,
    });
  }
}
