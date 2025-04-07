export interface ClientInvoicingModel {
  clientId: string;
  companyName: string;
  creditRating: number;
  paymentProcedure: string;
  paymentTerm: number;
  dayType: number;
  paymentMethodId: string;
  note: string;
}
