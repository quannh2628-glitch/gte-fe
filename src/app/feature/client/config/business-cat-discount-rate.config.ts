import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessCatDiscountRateTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  { field: 'taskUnit', label: 'Task Unit', type: ColumnType.Text },
  { field: 'task', label: 'Task', type: ColumnType.Text },
  { field: 'discountRate', label: 'Discount Rate(%)', type: ColumnType.Text },
  { field: 'note', label: 'Note', type: ColumnType.Text },
];
