import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const RoleTableColumns: TableColumModel[] = [
  { field: 'name', label: 'Role Name', type: ColumnType.Text },
  { field: 'code', label: 'Code', type: ColumnType.Text },
];
