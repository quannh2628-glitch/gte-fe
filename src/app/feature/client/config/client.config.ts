import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ClientTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No', type: ColumnType.Text, frozen: true, frozenAlign: 'left', left: '0' },
  { field: 'id', label: 'ID', type: ColumnType.Text, frozen: true, frozenAlign: 'left', left: '50px' },
  { field: 'clientName', label: 'Client Name', type: ColumnType.Text, frozen: true, frozenAlign: 'left', left: '100px' },
  { field: 'shortName', label: 'Short name', type: ColumnType.Text },
  { field: 'entity', label: 'Entity', type: ColumnType.Text },
  { field: 'stage', label: 'Stage', type: ColumnType.Text },
  { field: 'ltv', label: 'LTV(USD)', type: ColumnType.Text },
  { field: 'status', label: 'Status', type: ColumnType.Text },
  { field: 'cf1', label: 'CF1', type: ColumnType.Text },
  { field: 'cf2', label: 'CF2', type: ColumnType.Text },
  { field: 'otherPMs', label: 'Other PMs', type: ColumnType.Text },
  { field: 'industry', label: 'Industry', type: ColumnType.Text },
  { field: 'source', label: 'Source', type: ColumnType.Text },
  { field: 'obDate', label: 'OB Date', type: ColumnType.Text },
  { field: 'lastAssignedDate', label: 'Last Assigned Date', type: ColumnType.Text },
  { field: 'bp', label: '%BP', type: ColumnType.Text },
  { field: 'pp', label: '%PP', type: ColumnType.Text },
  { field: 'ip', label: '%IP', type: ColumnType.Text },
  { field: 'testimonial', label: 'Testimonial', type: ColumnType.Text },
  { field: 'creRating', label: 'Cre Rating', type: ColumnType.Text },
  { field: 'mainLocation', label: 'Main Location', type: ColumnType.Text },
];
