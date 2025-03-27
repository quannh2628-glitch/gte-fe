import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const EntityTableColumns: TableColumModel[] = [
  { field: 'code', label: 'Code', type: ColumnType.Text, width: '200px' },
  { field: 'name', label: 'Name', type: ColumnType.Text, width: '200px' },
  { field: 'phoneNumber', label: 'Phone Number', type: ColumnType.Text, width: '200px' },
  { field: 'address', label: 'Address', type: ColumnType.Text },
];
