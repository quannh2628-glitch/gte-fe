import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ResourceRequestTableColumns: TableColumModel[] = [
  { field: 'requestId', label: 'Request ID', type: ColumnType.Text, width: '150px' },
  { field: 'requestId', label: 'Status', type: ColumnType.Text, width: '100px' },

  { field: 'requestId', label: 'VM', type: ColumnType.Text, width: '150px' },

  { field: 'requestId', label: 'Requestor', type: ColumnType.Text, width: '150px' },

  { field: 'requestId', label: 'Source', type: ColumnType.Text, width: '100px' },

  { field: 'requestId', label: 'Target', type: ColumnType.Text, width: '100px' },

  { field: 'requestId', label: 'Service', type: ColumnType.Text, width: '150px' },

  { field: 'requestId', label: 'Date of Req', type: ColumnType.Text, width: '150px' },

  { field: 'requestId', label: 'Deadline', type: ColumnType.Text, width: '150px' },

  { field: 'requestId', label: 'Request Type', type: ColumnType.Text, width: '100px' },
];
