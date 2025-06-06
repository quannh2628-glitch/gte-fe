import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const StaffManagementTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  { field: 'code', label: 'ID', type: ColumnType.Text, filterable: true, filterType: FilterTypeEnum.Contains },
  { field: 'engName', label: 'Eng Name', type: ColumnType.Text, filterable: true, filterType: FilterTypeEnum.Contains },
  { field: 'userName', label: 'Account', type: ColumnType.Text, filterable: true, filterType: FilterTypeEnum.Contains },
  { field: 'email', label: 'Email', type: ColumnType.Text },
  { field: 'title', label: 'Title', type: ColumnType.Text },
  { field: 'role', label: 'Role', type: ColumnType.Text, filterable: true, filterType: FilterTypeEnum.Dropdown },
  {
    field: 'status',
    label: 'Status',
    type: ColumnType.Template,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: 'Active', value: 1 },
      { checked: false, label: 'In-Active', value: 0 },
    ],
  },
];
