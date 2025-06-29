import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const TestResultTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text },
  { field: 'createdDate', label: 'Created Date', type: ColumnType.Text },
  { field: 'createdBy', label: 'Created By', type: ColumnType.Text },
  { field: 'sourceLanguage', label: 'Source Lang', type: ColumnType.Text },
  { field: 'targetLanguage', label: 'Target Lang', type: ColumnType.Text },
  { field: 'service', label: 'Service', type: ColumnType.Text },
  { field: 'domain', label: 'Test Domain', type: ColumnType.Text },
  { field: 'result', label: 'Test Result', type: ColumnType.Text },
  { field: 'lqaer', label: 'LQAer', type: ColumnType.Text },
  { field: 'lqaForm', label: 'LQA Form', type: ColumnType.Text },
  { field: 'vmNote', label: "VM's Notes", type: ColumnType.Text },
];
