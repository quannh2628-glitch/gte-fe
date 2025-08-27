export interface DeadlineFormModel {
  id?: string;
  deadline: Date | null;
  deadlineTimezone: string | null;
  deliveryTime: string | null;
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
