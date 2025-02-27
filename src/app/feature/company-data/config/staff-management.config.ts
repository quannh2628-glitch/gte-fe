import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const StaffManagementTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  { field: 'code', label: 'ID', type: ColumnType.Text },
  { field: 'engName', label: 'Eng Name', type: ColumnType.Text },
  { field: 'userName', label: 'Account', type: ColumnType.Text },
  { field: 'email', label: 'Email', type: ColumnType.Text },
  { field: 'title', label: 'Title', type: ColumnType.Text },
  { field: 'role', label: 'Role', type: ColumnType.Text },
  { field: 'status', label: 'Status', type: ColumnType.Text },
  ]
