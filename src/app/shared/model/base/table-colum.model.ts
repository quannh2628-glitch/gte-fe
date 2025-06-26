import { ColumnType, FilterTypeEnum } from '@enum/column.type';

export interface TableColumModel {
  field: string;
  label: string;
  type: ColumnType;
  class?: string;
  style?: string;
  width?: string;
  minWidth?: string;
  frozen?: boolean;
  frozenAlign?: string;
  left?: string;
  right?: string;
  template?: any;
  filterable?: boolean;
  filterType?: FilterTypeEnum;
  filterData?: any;
}
