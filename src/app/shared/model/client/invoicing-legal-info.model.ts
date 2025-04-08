export interface InvoicingLegalInfoModel {
  id: string;
  clientId: string;
  legalName: string;
  clientAddress: string;
  taxNumber: string;
  contactName: string;
  invoicingEmail: string;
  cutOffDateType: number;
  cutOffDate: number;
}

export interface InvoicingLegalInfoTableModel {
  index: number;
  legalName: string;
  clientAddress: string;
  taxNumber: string;
  contactName: string;
  invoicingEmail: string;
  cutOffDateType: string;
  id: string;
}
