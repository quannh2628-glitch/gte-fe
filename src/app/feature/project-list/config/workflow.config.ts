import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const WorkflowTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'code', label: 'Task ID', type: ColumnType.Template },
  { field: 'supplierName', label: 'Supplier Name', type: ColumnType.Text, width: '150px' },
  { field: 'assigner', label: 'Assigner', type: ColumnType.Text, width: '150px' },
  { field: 'deadlineString', label: 'Deadline', type: ColumnType.Text, width: '200px' },
  { field: 'quantity', label: 'Volumn', type: ColumnType.Text, width: '50px' },
  { field: 'unit', label: 'Unit', type: ColumnType.Text, width: '100px' },
  { field: 'statusName', label: 'Status', type: ColumnType.Template, width: '200px' },
  { field: 'autoNextStep', label: 'Auto forward', type: ColumnType.Template },
];

export const TaskLogTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'actorName', label: 'Name', type: ColumnType.Text, width: '150px' },
  { field: 'date', label: 'Date', type: ColumnType.Text, width: '200px' },
  { field: 'action', label: 'Action', type: ColumnType.Text, width: '150px' },
  { field: 'note', label: 'Details', type: ColumnType.Text },
];
