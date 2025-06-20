export interface LeadContactModel {
  id: string;
  name: string;
  email: string;
  title: string;
  phoneCode: string;
  phoneNumber: string;
}

export interface LeadPoofModel {
  id: string;
  name: string;
}

export interface LeadTrackingModel {
  id: string;
  code: string;
  shortName: string;
  companyName: string;
  leadCategory: number;
  onboardingDate: string;
  handledById: string;
  country: number;
  city: string;
  website: string;
  emailDomain: string;
  industryId: string;
  companySizeId: string;
  entityId: string;
  currencyId: string;
  leadStageId: string;
  leadScore: number;
  leadSource: number;
  leadSourceType: number;
  leadSourceId: string;
  leadSourceOeId: string;
  leadSourceNote: string;
  note: string;
  noteHistory?: string;
  createdBy: string;
  createdDate: string;
  isApproved: boolean;
  leadContacts: LeadContactModel[];
  leadProof: LeadPoofModel;
}
