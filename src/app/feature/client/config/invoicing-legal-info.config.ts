import { ColumnType } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const InvoicingLegalInfoTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No.', type: ColumnType.Text },
  { field: 'legalName', label: 'Legal Name', type: ColumnType.Text },
  { field: 'taxNumber', label: 'Tax No.', type: ColumnType.Text },
  { field: 'clientAddress', label: "Client's Address", type: ColumnType.Text },
  { field: 'contactName', label: 'Contact Name', type: ColumnType.Text },
  { field: 'invoicingEmail', label: 'Invoicing Email', type: ColumnType.Text },
  { field: 'cutOffDateType', label: 'Cut-off Date', type: ColumnType.Text },
];
