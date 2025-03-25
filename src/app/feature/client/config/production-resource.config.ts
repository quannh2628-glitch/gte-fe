import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ProductionResourceTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text },
  { field: 'source', label: 'Source', type: ColumnType.Text },
  { field: 'target', label: 'Target', type: ColumnType.Text },
  { field: 'expertise', label: 'Expertise', type: ColumnType.Text },
  { field: 'role', label: 'Role', type: ColumnType.Text },
  { field: 'inhouseFL', label: 'InhouseFL', type: ColumnType.Text },
  { field: 'remark', label: 'Remark', type: ColumnType.Text },
];
