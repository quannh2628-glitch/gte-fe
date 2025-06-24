import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ProductionInfoTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text },
  { field: 'sourceLang', label: 'Source Lang', type: ColumnType.Text },
  { field: 'targetLang', label: 'Target Lang', type: ColumnType.Text },
  { field: 'service', label: 'Service', type: ColumnType.Text },
  { field: 'rate', label: 'Rate', type: ColumnType.Text },
  { field: 'unit', label: 'Unit', type: ColumnType.Text },
  { field: 'domain', label: 'Domain', type: ColumnType.Text },
  { field: 'status', label: 'Status', type: ColumnType.Text },
];
