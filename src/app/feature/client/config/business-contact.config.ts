import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessContactTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  { field: 'name', label: 'Name', type: ColumnType.Text },
  { field: 'email', label: 'Email Address', type: ColumnType.Text },
  { field: 'firstEmailContactDateString', label: 'First Contact Date', type: ColumnType.Text },
  { field: 'lastEmailContactDateString', label: 'Latest Contact Date', type: ColumnType.Text },
  { field: 'createdDateString', label: 'Created Date', type: ColumnType.Text },
];
