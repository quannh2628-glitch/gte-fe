import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ProductionHistoryTableColumns: TableColumModel[] = [
  { field: 'version', label: 'Version', type: ColumnType.Text },
  { field: 'username', label: 'Username', type: ColumnType.Text },
  { field: 'date', label: 'Date', type: ColumnType.Text },
  { field: 'modifiedItems', label: 'Modified Items', type: ColumnType.Text },
];
