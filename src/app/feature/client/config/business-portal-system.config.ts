import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessPortalSystemTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  { field: 'name', label: 'Name', type: ColumnType.Text },
  { field: 'url', label: 'URL', type: ColumnType.Text },
  { field: 'userName', label: 'Username', type: ColumnType.Text },
  { field: 'password', label: 'Password', type: ColumnType.Text },
  { field: 'note', label: 'Note', type: ColumnType.Text },
];
