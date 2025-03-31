export interface LeadTrackingResponseModel {
  succeeded: boolean;
  message: string | null;
  errors: string[] | null;
  data: LeadTrackingItemModel[];
  pageNumber: number;
  pageSize: number;
  total: number;
}

export interface LeadTrackingItemModel {
  id: string;
  index: number;
  code: string;
  companyName: string;
  handledBy: string;
  leadCategory: string;
  companySize: string;
  entity: string;
  leadStage: string;
  leadScore: number;
  leadSourceType: string;
  industry: string;
  contactPersons: string;
  emails: string;
  country: string;
  createdBy: string;
  onboardingDate: string;
  clientId: string;
} 