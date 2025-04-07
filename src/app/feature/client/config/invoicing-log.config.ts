import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const InvoicingLogTableColumns: TableColumModel[] = [
  { field: 'username', label: 'Username', type: ColumnType.Text },
  { field: 'rate', label: 'Rate', type: ColumnType.Text },
  { field: 'note', label: 'Note', type: ColumnType.Text },
  { field: 'createdDate', label: 'Modified Item(s)', type: ColumnType.Text },
];
