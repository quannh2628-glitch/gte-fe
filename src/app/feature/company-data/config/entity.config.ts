import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const EntityTableColumns: TableColumModel[] = [
  { field: 'code', label: 'Code', type: ColumnType.Text },
  { field: 'name', label: 'Name', type: ColumnType.Text },
  { field: 'phoneNumber', label: 'Phone Number', type: ColumnType.Text },
  { field: 'address', label: 'Address', type: ColumnType.Text },
];
