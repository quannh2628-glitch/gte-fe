export interface ApprovedServiceAndRateTableModel {
  sourceLanguage: string;
  targetLanguage: string;
  service: string;
  rate: string;
  unit: string;
  domain: string;
  status: string;
}

export interface VendorSelfClaimServiceAndRateTableModel {
  id: string;
  index: number;
  sourceLanguage: string;
  targetLanguage: string;
  service: string;
  rate: string;
  unit: string;
  domain: string;
}
export interface ProductionInfoModel {
  approvedServiceAndRate: ApprovedServiceAndRateTableModel[];
  vendorSelfClaimServiceAndRate: VendorSelfClaimServiceAndRateTableModel[];
  catTools: string[];
}
