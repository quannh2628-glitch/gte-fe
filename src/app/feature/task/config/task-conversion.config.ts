import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const TaskConversionTableColumns: TableColumModel[] = [
  { field: 'service', label: 'Service', type: ColumnType.Text, width: '100px' },
  { field: 'unit', label: 'Unit', type: ColumnType.Text, width: '200px' },
  { field: 'conversionRate', label: 'Conversion to Translation Word', type: ColumnType.Template, width: '250px' },
  { field: 'description', label: 'Description', type: ColumnType.Template },
];
