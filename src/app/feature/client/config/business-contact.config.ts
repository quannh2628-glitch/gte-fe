import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessContactTableColumns: TableColumModel[] = [
  { field: 'name', label: 'Name', type: ColumnType.Text },
  { field: 'title', label: 'Title', type: ColumnType.Text },
  { field: 'email', label: 'Email', type: ColumnType.Text },
  { field: 'phone', label: 'Phone', type: ColumnType.Text },
  { field: 'mailboxDate', label: 'Mailbox Date', type: ColumnType.Text },
  { field: 'syncDate', label: 'Sync Date', type: ColumnType.Text },
];
