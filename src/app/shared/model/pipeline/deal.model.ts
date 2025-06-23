export interface DealModel {
  clientOrLeadId: string;
  clientOrLeadName: string;
  clientOrLeadCode: string;
  leadScore: number;
  leadScoreStr?: string;
  createdDate: string;
  contact: string;
  email: string;
  phone: string;
  dealName: string;
  ownerId: string;
  priority: number;
  amount: number;
  currencyId: string;
  closeDate: string;
  type: number;
  lastActivity: string;
  nextStep: string;
  id: string;
}
