import { ColumnType } from '@enum/column.type';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';

export const CategoryTypeList: OptionModel[] = [
  { value: '1', label: 'Category 1' },
  { value: '2', label: 'Category 2' },
  { value: '3', label: 'Category 3' },
];

export const CategoryTableColumns: TableColumModel[] = [
  { field: 'index', label: 'index', type: ColumnType.Text, width: '50px' },
  { field: 'name', label: 'Name', type: ColumnType.Text, width: '200px' },
  { field: 'description', label: 'Description', type: ColumnType.Text },
];
