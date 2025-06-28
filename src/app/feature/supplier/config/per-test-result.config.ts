import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const PerformanceTestResultTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text },
  { field: 'no', label: 'FB Date', type: ColumnType.Text },
  { field: 'no', label: 'FB By', type: ColumnType.Text },
  { field: 'no', label: 'Task ID', type: ColumnType.Text },
  { field: 'no', label: 'Language Pair', type: ColumnType.Text },
  { field: 'no', label: 'Score', type: ColumnType.Text },
  { field: 'no', label: 'Comment', type: ColumnType.Text },
];
