import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const InvoicingHistoryTableColumns: TableColumModel[] = [
  { field: 'user', label: 'User', type: ColumnType.Text },
  { field: 'rating', label: 'Rating', type: ColumnType.Text },
  { field: 'feedback', label: 'Feedback', type: ColumnType.Text },
  { field: 'createdDate', label: 'Created Date', type: ColumnType.Text },
];
