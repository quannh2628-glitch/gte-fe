import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const PerAMPMNoteTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No.', type: ColumnType.Text },
  { field: 'no', label: 'VM', type: ColumnType.Text },
  { field: 'no', label: 'Date', type: ColumnType.Text },
  { field: 'no', label: 'Source Language', type: ColumnType.Text },
  { field: 'no', label: 'Target Language', type: ColumnType.Text },
  { field: 'no', label: 'Domain', type: ColumnType.Text },
  { field: 'no', label: 'Content', type: ColumnType.Text },
];
