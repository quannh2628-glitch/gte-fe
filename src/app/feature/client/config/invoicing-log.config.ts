import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const InvoicingLogTableColumns: TableColumModel[] = [
  { field: 'username', label: 'User', type: ColumnType.Text },
  { field: 'rate', label: 'Rate', type: ColumnType.Text },
  { field: 'note', label: 'Feedback', type: ColumnType.Text },
  { field: 'createdDate', label: 'Created Date', type: ColumnType.Text },
];
