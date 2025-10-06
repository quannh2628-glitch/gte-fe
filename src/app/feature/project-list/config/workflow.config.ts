import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const WorkflowTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'code', label: 'Task ID', type: ColumnType.Text, width: '200px' },
  { field: 'supplierName', label: 'Supplier Name', type: ColumnType.Text, width: '150px' },
  { field: 'assigner', label: 'Assigner', type: ColumnType.Text, width: '150px' },
  { field: 'deadlineString', label: 'Deadline', type: ColumnType.Text, width: '150px' },
  { field: 'quantity', label: 'Volumn', type: ColumnType.Text, width: '50px' },
  { field: 'unit', label: 'Unit', type: ColumnType.Text, width: '100px' },
  { field: 'statusName', label: 'Status', type: ColumnType.Template, width: '100px' },
  { field: 'autoNextStep', label: 'Auto forward', type: ColumnType.Template },
];
