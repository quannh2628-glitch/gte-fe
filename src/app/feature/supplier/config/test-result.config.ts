import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const TestResultTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text },
  { field: 'createdDate', label: 'Created Date', type: ColumnType.Text },
  { field: 'createdBy', label: 'createdBy', type: ColumnType.Text },
  { field: 'sourceLang', label: 'Source Lang', type: ColumnType.Text },
  { field: 'targetLang', label: 'Target Lang', type: ColumnType.Text },
  { field: 'service', label: 'Service', type: ColumnType.Text },
  { field: 'testDomain', label: 'Test Domain', type: ColumnType.Text },
  { field: 'testResult', label: 'Test Result', type: ColumnType.Text },
  { field: 'lqaer', label: 'LQAer', type: ColumnType.Text },
  { field: 'lqaForm', label: 'LQA Form', type: ColumnType.Text },
  { field: 'vmNotes', label: "VM's Notes", type: ColumnType.Text },
];
