import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const SupplierTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No.', type: ColumnType.Text, width: '40px' },
  { field: 'code', label: 'ID', type: ColumnType.Text, width: '50px' },
  { field: 'fullName', label: 'Full name', type: ColumnType.Template, width: '200px' },
  { field: 'service', label: 'Service', type: ColumnType.Text, width: '80px' },
  { field: 'quality', label: 'Quality', type: ColumnType.Text, width: '80px' },
  { field: 'level', label: 'Level', type: ColumnType.Text, width: '80px' },
  { field: 'status', label: 'Coop. Status', type: ColumnType.Text, width: '100px' },
  { field: 'nativeLanguage', label: 'Native Language', type: ColumnType.Text, width: '150px' },
  { field: 'location', label: 'Location', type: ColumnType.Text, width: '50px' },
  { field: 'vmIncharge', label: 'VM In Charge', type: ColumnType.Text, width: '150px' },
  { field: 'lastAssignedDate', label: 'Last Assigned Date', type: ColumnType.Text, width: '200px' },
  { field: 'onboardingDate', label: 'OB Date', type: ColumnType.Text, minWidth: '200px' },
];
