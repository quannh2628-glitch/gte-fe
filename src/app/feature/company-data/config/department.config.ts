import { ColumnType } from '@enum/column.type';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';

export const DepartmentTableColumns: TableColumModel[] = [
  { field: 'name', label: 'Name', type: ColumnType.Text },
  { field: 'code', label: 'Code', type: ColumnType.Text },
];
