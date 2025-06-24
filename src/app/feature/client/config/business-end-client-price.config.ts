import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessEndClientPriceTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  { field: 'product', label: 'Product', type: ColumnType.Text },
  { field: 'serviceType', label: 'Service Type', type: ColumnType.Text },
  { field: 'service', label: 'Service', type: ColumnType.Text },
  { field: 'sourceLanguage', label: 'Source', type: ColumnType.Text },
  { field: 'targetLanguage', label: 'Target', type: ColumnType.Text },
  { field: 'expertise', label: 'Domain', type: ColumnType.Text },
  { field: 'unit', label: 'Unit', type: ColumnType.Text },
  { field: 'unitPrice', label: 'Unit Price', type: ColumnType.Text },
  { field: 'priceStatus', label: 'Price Status', type: ColumnType.Text },
  { field: 'note', label: 'Note', type: ColumnType.Text },
  { field: 'effectiveDate', label: 'Effective Date', type: ColumnType.Text },
];
