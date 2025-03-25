import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const InvoicingLegalInfoTableColumns: TableColumModel[] = [
  { field: 'no', label: 'No.', type: ColumnType.Text },
  { field: 'legalName', label: 'Legal Name', type: ColumnType.Text },
  { field: 'entity', label: 'Entity', type: ColumnType.Text },
  { field: 'invoicingAddress', label: 'Invoicing Address', type: ColumnType.Text },
  { field: 'taxNo', label: 'Tax No.', type: ColumnType.Text },
];
