import { TableColumModel } from '@model/base/table-colum.model';
import { ColumnType } from '@enum/column.type';

export const VPAnnouncementTableColumns: TableColumModel[] = [
  { field: 'title', label: 'Title', type: ColumnType.Text },
  { field: 'validDate', label: 'Valid From', type: ColumnType.Date },
  { field: 'expiredDate', label: 'Valid To', type: ColumnType.Date },
];
