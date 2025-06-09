import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const VPAnnouncementTableColumns: TableColumModel[] = [
  { field: 'title', label: 'Title', type: ColumnType.Text },
  { field: 'validDate', label: 'Valid From', type: ColumnType.Date, width: '200px' },
  { field: 'expiredDate', label: 'Valid To', type: ColumnType.Date, width: '200px' },
];
