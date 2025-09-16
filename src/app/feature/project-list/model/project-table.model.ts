import { DeadlineFormModel } from './project-form.model';

export interface ProjectTableModel {
  id: string;
  index: number;
  code: string;
  name: string;
  clientName: string;
  status: string;
  sale: string;
  am: string;
  pm: string;
  startDate: string;
  endDate: string;
  runningDate: string;
  currency: string;
  rev: string;
  revUSD: string;
  vat: string;
  poAmt: string;
  actCost: string;
  actMargin: string;
  actMarginPercentage: string;
  invStatus: string;
  invoicedAmt: string;
  amtToInv: string;
  invDate: string;
  paidDate: string;
  entity: string;
  commType: string;
  notes: string;
  isLocked: boolean;
  checked?: boolean;
}
export interface StaffContributionModel {
  staffId: string;
  staffName: string;
  contribution: number;
}

export interface LanguagePairModel {
  sourceLanguage: number;
  targetLanguage: number;
}
export interface ProjectModel {
  id: string;
  clientId: string;
  clientName: string;
  clientCode: string;
  code: string;
  createdBy: string;
  name: string;
  projectType: number;
  status: number;
  startDate: string;
  endDate: string;
  runningDate: string;
  serviceId: string;
  currencyId: string;
  entityId: string;
  revenueCredit: string;
  type: string;
  domainIds: string[];
  saleId?: string;
  saleName?: string;
  aMs: StaffContributionModel[];
  pMs: StaffContributionModel[];
  notes: string;
  languagePairs: LanguagePairModel[];
  deadlines: DeadlineFormModel[];
  autoTags: string[];
  tagIds: string[];
}
