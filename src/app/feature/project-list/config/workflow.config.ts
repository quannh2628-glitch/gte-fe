import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const WorkflowTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Task ID', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Supplier Name', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Assigner', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Deadline', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Volumn', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Unit', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Status', type: ColumnType.Text, width: '50px' },
  { field: 'no', label: 'Auto forward', type: ColumnType.Text, width: '50px' },
];
