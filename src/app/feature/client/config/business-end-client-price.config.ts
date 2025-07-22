import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessEndClientPriceTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'product', label: 'Product', type: ColumnType.Text, width: '100px' },
  { field: 'serviceType', label: 'Service Type', type: ColumnType.Text, width: '150px' },
  { field: 'service', label: 'Service', type: ColumnType.Text, width: '100px' },
  { field: 'sourceLanguage', label: 'Source', type: ColumnType.Text, width: '100px' },
  { field: 'targetLanguage', label: 'Target', type: ColumnType.Text, width: '100px' },
  { field: 'expertise', label: 'Domain', type: ColumnType.Text, width: '150px' },
  { field: 'unit', label: 'Unit', type: ColumnType.Text, width: '100px' },
  { field: 'unitPrice', label: 'Unit Price', type: ColumnType.Text, width: '100px' },
  { field: 'priceStatus', label: 'Price Status', type: ColumnType.Text, width: '100px' },
  { field: 'note', label: 'Note', type: ColumnType.Text, width: '100px' },
  { field: 'effectiveDate', label: 'Effective Date', type: ColumnType.Text, width: '100px' },
];
