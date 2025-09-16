export interface DeadlineFormModel {
  id?: string;
  deadline: any;
  deadlineTimezone: string | null;
  deliveryTime: any;
  deliveryTimezone: string | null;
  pmId: string | null;
  clientFacingId: string | null;
}

export interface LeadProjectInfo {
  leadId: string;
  projectType: number;
  status: number;
  currencyId: string;
  entityId: string;
  saleId: string;
}
