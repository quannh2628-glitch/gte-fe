import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const WorkflowTemplateTableColumns: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.Text, width: '50px' },
  { field: 'name', label: 'Workflow Name', type: ColumnType.Text, width: '150px' },
  { field: 'description', label: 'Description', type: ColumnType.Text },
  { field: 'flow', label: 'Flows', type: ColumnType.Text },
];
