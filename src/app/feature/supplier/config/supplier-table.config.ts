import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const SupplierTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text },
  { field: 'id', label: 'Id', type: ColumnType.Text },
  { field: 'fullName', label: 'Full Name', type: ColumnType.Text },
  { field: 'service', label: 'Service', type: ColumnType.Text },
  { field: 'quality', label: 'Quality', type: ColumnType.Text },
  { field: 'level', label: 'Level', type: ColumnType.Text },
  { field: 'coopStatus', label: 'Coop. Status', type: ColumnType.Text },
  { field: 'nativeLanguage', label: 'Native Language', type: ColumnType.Text },
  { field: 'location', label: 'Location', type: ColumnType.Text },
  { field: 'vmInCharge', label: 'VM In Charge', type: ColumnType.Text },
  { field: 'lastAssignedDate', label: 'Last Assigned Date', type: ColumnType.Text },
  { field: 'obDate', label: 'OB Date', type: ColumnType.Text },
];
