import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const LeadConversionTableColumns: TableColumModel[] = [
  {
    field: 'index',
    label: 'No',
    type: ColumnType.Text,
    width: '50px',
    frozen: true,
    frozenAlign: 'left',
    left: '0',
  },
  {
    field: 'staffName',
    label: 'Staff',
    type: ColumnType.Text,
    width: '150px',
    frozen: true,
    frozenAlign: 'left',
    left: '50px',
    class: 'last-item',
  },
  { field: 'jan', label: 'Jan', type: ColumnType.Template },
  { field: 'feb', label: 'Feb', type: ColumnType.Template },
  { field: 'mar', label: 'Mar', type: ColumnType.Template },
  { field: 'apr', label: 'Apr', type: ColumnType.Template },
  { field: 'may', label: 'May', type: ColumnType.Template },
  { field: 'jun', label: 'Jun', type: ColumnType.Template },
  { field: 'jul', label: 'Jul', type: ColumnType.Template },
  { field: 'aug', label: 'Aug', type: ColumnType.Template },
  { field: 'sep', label: 'Sep', type: ColumnType.Template },
  { field: 'oct', label: 'Oct', type: ColumnType.Template },
  { field: 'nov', label: 'Nov', type: ColumnType.Template },
  { field: 'dec', label: 'Dec', type: ColumnType.Template },
];
