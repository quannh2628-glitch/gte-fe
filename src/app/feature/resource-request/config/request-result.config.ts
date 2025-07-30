import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const RequestResultTableColumns: TableColumModel[] = [
  {
    field: 'modifiedDateString',
    label: 'Date & Time',
    type: ColumnType.Text,
    width: '200px',
  },
  {
    field: 'supplierCode',
    label: 'ID',
    type: ColumnType.Text,
    width: '100px',
  },
  {
    field: 'fullName',
    label: 'Full name',
    type: ColumnType.Text,
    width: '150px',
  },
  {
    field: 'service',
    label: 'Service',
    type: ColumnType.Text,
    width: '150px',
  },
  {
    field: 'rate',
    label: 'Rate',
    type: ColumnType.Text,
    width: '100px',
  },
  {
    field: 'currency',
    label: 'Currency',
    type: ColumnType.Text,
    width: '100px',
  },
  {
    field: 'unit',
    label: 'Unit',
    type: ColumnType.Text,
    width: '100px',
  },
  {
    field: 'dailyCapacity',
    label: 'Daily Capacity',
    type: ColumnType.Text,
    width: '100px',
  },
  {
    field: 'taskType',
    label: 'Task Type',
    type: ColumnType.Text,
    width: '100px',
  },
  {
    field: 'attachment',
    label: 'Attachment',
    type: ColumnType.Template,
    width: '150px',
  },
  {
    field: 'vmNote',
    label: 'VM Notes',
    type: ColumnType.Template,
    minWidth: '200px',
  },
];
