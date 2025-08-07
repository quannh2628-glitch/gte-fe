import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';
import { DatetimeHelper } from '../../../shared/helper/datetime.helper';

export const PMAvailabilityTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No.', type: ColumnType.Text, width: '50px' },
  { field: 'name', label: 'PM Name', type: ColumnType.Text, width: '200px' },
  { field: 'description', label: 'Job Title', type: ColumnType.Text, width: '200px' },
  { field: 'index', label: `Status (${DatetimeHelper.dateToDateStr(new Date())})`, type: ColumnType.Text, minWidth: '250px' },
  { field: 'name', label: '7-day OT (h)', type: ColumnType.Text, width: '100px' },
  { field: 'description', label: 'Current Month OT (h)', type: ColumnType.Text, width: '150px' },
  { field: 'index', label: 'Last Updated Time', type: ColumnType.Text, width: '150px' },
];
