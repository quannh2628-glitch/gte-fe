import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const CurrencyTableColumns: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.Number, width: '50px' },
  { field: 'name', label: 'Name', type: ColumnType.Text, width: '100px' },
  { field: 'exchangeRate', label: 'Exchange Rate', type: ColumnType.Number, width: '120px' },
  { field: 'effectiveDate', label: 'Effective Date', type: ColumnType.Text },
];

export const CurrencyLogTableColumns: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.Number },
  { field: 'effectiveDate', label: 'Effective Date', type: ColumnType.Text },
  { field: 'exchangeRate', label: 'Exchange Rate', type: ColumnType.Number },
  { field: 'log', label: 'Log', type: ColumnType.Template },
];
