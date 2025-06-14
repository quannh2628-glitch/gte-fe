import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const EmailContactTableColumn: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.Text, width: '200px' },
  { field: 'email', label: 'Email', type: ColumnType.Text, width: '200px' },
  { field: 'name', label: 'Name', type: ColumnType.Text, width: '200px' },
  { field: 'firstEmailContactDateString', label: 'First Contract Date', type: ColumnType.Text, width: '200px' },
  { field: 'lastEmailContactDateString', label: 'Latest Contact Date', type: ColumnType.Text, width: '200px' },
  { field: 'createdDateString', label: 'Created Date', type: ColumnType.Text, width: '200px' },
];
