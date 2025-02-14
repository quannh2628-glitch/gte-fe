import { ColumnType } from '@enum/column.type';


export interface TableColumModel {
  field: string;
  label: string;
  type: ColumnType;
  class?: string;
  style?: string;
  width?: string;
  template?: any;
}
