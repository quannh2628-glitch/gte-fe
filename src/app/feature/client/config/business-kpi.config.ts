import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const BusinessKPITableColumns: TableColumModel[] = [
  { field: 'projectId', label: 'Project ID', type: ColumnType.Text },
  { field: 'startDate', label: 'Start Date', type: ColumnType.Text },
  { field: 'endDate', label: 'End Date', type: ColumnType.Text },
  { field: 'issueType', label: 'Issue Type', type: ColumnType.Text },
  { field: 'Severity', label: 'Severity', type: ColumnType.Text },
  { field: 'Note', label: 'Note', type: ColumnType.Text },
];
