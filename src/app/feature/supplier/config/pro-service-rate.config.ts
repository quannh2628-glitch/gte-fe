import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ProServiceRateTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No.', type: ColumnType.Text },
  { field: 'sourceLanguage', label: 'Source Lang', type: ColumnType.Text },
  { field: 'targetLanguage', label: 'Target Lang', type: ColumnType.Text },
  { field: 'service', label: 'Service', type: ColumnType.Text },
  { field: 'rate', label: 'Rate', type: ColumnType.Text },
  { field: 'unit', label: 'Unit', type: ColumnType.Text },
  { field: 'domain', label: 'Domain', type: ColumnType.Text },
  { field: 'status', label: 'Status', type: ColumnType.Text },
];
