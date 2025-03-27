import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const DepartmentTableColumns: TableColumModel[] = [
  { field: 'name', label: 'Name', type: ColumnType.Text, width: '250px' },
  { field: 'code', label: 'Code', type: ColumnType.Text },
];
