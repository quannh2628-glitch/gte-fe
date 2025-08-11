import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';
import { DatetimeHelper } from '../../../shared/helper/datetime.helper';

export const PMAvailabilityTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No.', type: ColumnType.Text, width: '50px' },
  {
    field: 'staffName',
    label: 'PM Name',
    type: ColumnType.Text,
    width: '200px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },
  { field: 'title', label: 'Job Title', type: ColumnType.Text, width: '200px' },
  {
    field: 'lastChangeStatusName',
    label: `Status (${DatetimeHelper.dateToDateStr(new Date())})`,
    type: ColumnType.Template,
    minWidth: '250px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },
  { field: 'sevenDayOT', label: '7-day OT (h)', type: ColumnType.Text, width: '100px' },
  { field: 'currentMonthOT', label: 'Current Month OT (h)', type: ColumnType.Text, width: '150px' },
  { field: 'lastChangeDateString', label: 'Last Updated Time', type: ColumnType.Text, width: '200px' },
];
