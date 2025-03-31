import { LeadTrackingFilterModel } from './lead-tracking-filter.model';

export interface LeadTrackingRequestModel {
  pageNumber: number;
  pageSize: number;
  searchText: string;
  sortField?: string;
  sortOrder?: number;
  filter?: LeadTrackingFilterModel;
} 