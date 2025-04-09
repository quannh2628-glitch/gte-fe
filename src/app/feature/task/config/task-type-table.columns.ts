import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const TaskTypeTableColumns: TableColumModel[] = [
  { field: 'index', label: 'Index', type: ColumnType.Number },
  { field: 'code', label: 'Code', type: ColumnType.Text },
  { field: 'name', label: 'Name', type: ColumnType.Text },
  { field: 'description', label: 'Description', type: ColumnType.Text },
  { field: 'unit', label: 'Unit', type: ColumnType.Text },
  { field: 'unitPerHour', label: 'Unit Per Hour', type: ColumnType.Number },
  { field: 'unitPerTranslationWord', label: 'Unit Per Translation Word', type: ColumnType.Number },
  { field: 'qualityCriteria', label: 'Quality Criteria', type: ColumnType.Text },
  { field: 'serviceCriteria', label: 'Service Criteria', type: ColumnType.Text },
];
