export interface ClientModel {
  code: string;
  clientName: string;
  shortName: string;
  website: string;
  country: number;
  entityId: string;
  industryId: string;
  leadSource: number;
  currencyId: string;
  timezone: string;
  status: number;
  stage: number;
  size: number;
  facingStaff1: string;
  facingStaff2: string;
  facingStaff3: string;
  sales: string[];
  am: string;
  pMs: string[];
  onboardingDate: string;
  email: string;
  facingHistory: string;
  id: string;
}

export interface ClientTableModel {
  index: number;
  code: string;
  clientName: string;
  shortName: string;
  entity: string;
  stage: string;
  status: string;
  size: string;
  ltv: null;
  cF1: string;
  cF2: string;
  cF3: string;
  pMs: string;
  industry: string;
  source: string;
  onboardingDate: string;
  lastAssignedDate: string;
  bp: string;
  pp: string;
  ip: string;
  testimonial: string;
  rating: string;
  location: string;
  id: string;
}

export interface QuickClientModel {
  id: string;
  code: string;
  clientName: string;
  shortName: string;
  phoneNumber: string;
  email: string;
}
