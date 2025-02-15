import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const CurrencyTableColumns: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.NUMBER },
  { field: 'name', label: 'Name', type: ColumnType.TEXT },
  { field: 'exchangeRate', label: 'Exchange Rate', type: ColumnType.TEXT },
  { field: 'effectiveDate', label: 'Effective Date', type: ColumnType.TEXT },
];
