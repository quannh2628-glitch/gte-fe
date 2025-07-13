import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const TestResultTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'createdDate', label: 'Created Date', type: ColumnType.Text, width: '100px' },
  { field: 'createdBy', label: 'Created By', type: ColumnType.Text, width: '100px' },
  { field: 'sourceLanguage', label: 'Source Lang', type: ColumnType.Text, width: '100px' },
  { field: 'targetLanguage', label: 'Target Lang', type: ColumnType.Text, width: '100px' },
  { field: 'service', label: 'Service', type: ColumnType.Text, width: '150px' },
  { field: 'domain', label: 'Test Domain', type: ColumnType.Text, width: '200px' },
  { field: 'result', label: 'Test Result', type: ColumnType.Text, width: '150px' },
  { field: 'lqaer', label: 'LQAer', type: ColumnType.Text, width: '100px' },
  { field: 'lqaForm', label: 'LQA Form', type: ColumnType.Template, width: '200px' },
  { field: 'vmNote', label: "VM's Notes", type: ColumnType.Text, width: '200px' },
];

export const PerTestResultTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text, width: '50px' },
  { field: 'createdDate', label: 'Created Date', type: ColumnType.Text, width: '100px' },
  { field: 'createdBy', label: 'Created By', type: ColumnType.Text, width: '100px' },
  { field: 'sourceLanguage', label: 'Source Lang', type: ColumnType.Text, width: '100px' },
  { field: 'targetLanguage', label: 'Target Lang', type: ColumnType.Text, width: '100px' },
  { field: 'service', label: 'Service', type: ColumnType.Text, width: '150px' },
  { field: 'domain', label: 'Test Domain', type: ColumnType.Text, width: '200px' },
  { field: 'result', label: 'Test Result', type: ColumnType.Text, width: '150px' },
  { field: 'lqaer', label: 'LQAer', type: ColumnType.Text, width: '100px' },
  { field: 'vmNote', label: "VM's Notes", type: ColumnType.Text, width: '200px' },
];
