import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const InvoicingLogTableColumns: TableColumModel[] = [
  { field: 'userName', label: 'UserName', type: ColumnType.Text },
  { field: 'date', label: 'Date', type: ColumnType.Text },
  { field: 'modifiedItems', label: 'Modified Item(s)', type: ColumnType.Text },
];
