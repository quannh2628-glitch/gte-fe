export interface LeadTrackingFilterModel {
    code?: string;
    companyName?: string;
    handledBy?: string[];
    leadCategories?: number[];
    companySizes?: string[];
    entities?: string[];
    leadStages?: string[];
    leadScores?: number[];
    leadSourceTypes?: number[];
    industries?: string[];
    contactPerson?: string;
    email?: string;
    countries?: number[];
    createdBy?: string;
    onboardingDateFrom?: string;
    onboardingDateTo?: string;
    clientId?: string;
}

export interface LeadTrackingRequestModel {
    pageNumber: number;
    pageSize: number;
    searchText: string;
    filter: LeadTrackingFilterModel;
} 