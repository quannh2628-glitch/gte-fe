import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const PerAMPMNoteTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No.', type: ColumnType.Text },
  { field: 'createdBy', label: 'AM/PM', type: ColumnType.Text },
  { field: 'createdDate', label: 'Date', type: ColumnType.Text },
  { field: 'sourceLanguage', label: 'Source Language', type: ColumnType.Text },
  { field: 'targetLanguage', label: 'Target Language', type: ColumnType.Text },
  { field: 'domain', label: 'Domain', type: ColumnType.Text },
  { field: 'content', label: 'Content', type: ColumnType.Template },
];
