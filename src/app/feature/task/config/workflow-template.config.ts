import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const WorkflowTemplateTableColumns: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.Text },
  { field: 'workflowName', label: 'Workflow Name', type: ColumnType.Text },
  { field: 'description', label: 'Description', type: ColumnType.Text },
  { field: 'flow', label: 'Flows', type: ColumnType.Text },
];
