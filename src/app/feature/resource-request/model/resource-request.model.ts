import { FileModel } from '@model/file.model';

export interface ResourceRequestTableModel {
  id: string;
  requestID: string;
  status: string;
  vm: string;
  requestor: string;
  requestorId: string;
  sourceLanguage: string;
  targetLanguage: string;
  service: string;
  dateOfRequestString: string;
  deadlineString: string;
  requestType: string;
}

export interface ResourceRequestServiceModel {
  id?: string;
  taskTypeId: string;
  numberOfResource: number;
  currencyId: string;
  rateUnit: number;
  preferredBuyingRate: number;
  maximumBuyingRate: number;
}

export interface ResourceRequestModel {
  requestType: number;
  deadline: string;
  deadlineTimezone: string;
  clientOrLeadId: string;
  leadScore: number;
  projectStatus: number;
  sourceLanguage: number;
  targetLanguage: number;
  domainIds: string[];
  dailyVolume: string;
  totalVolume: string;
  otherTools: string;
  otherNotes: string;
  isSubmit: boolean;
  catToolIds: string[];
  resourceRequestServices: ResourceRequestServiceModel[];
}

export interface QuickSearchModel {
  code: string;
  fullName: string;
  id: string;
  leadScore: number | null;
  shortName: string;
  type: string;
}

export interface ResourceRequestItemModel {
  id: string;
  requestID: string;
  dateOfRequest: string;
  createdBy: string;
  status: string;
  requestType: number;
  deadline: number;
  deadlineTimezone: string;
  clientOrLeadId: string;
  leadOrClientFullName: string;
  leadScore: number;
  projectStatus: number;
  sourceLanguage: number;
  targetLanguage: number;
  domainIds: string[];
  dailyVolume: string;
  totalVolume: string;
  otherTools: string;
  otherNotes: string;
  catToolIds: string[];
  resourceRequestServices: ResourceRequestServiceModel[];
  resourceRequestUploadFiles: FileModel[];
}
