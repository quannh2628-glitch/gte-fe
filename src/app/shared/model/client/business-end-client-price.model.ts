export interface BusinessEndClientPriceModel {
  id: string;
  clientId: string;
  productLine: string;
  serviceTypeId: string;
  serviceId: string;
  expertiseId: string;
  sourceLanguage: number;
  targetLanguage: number;
  unit: number;
  unitPrice: number;
  priceStatus: number;
  effectiveDate: string;
  note: string;
}

export interface BusinessEndClientPriceTableModel {
  id: string;
  index: number;
  product: string;
  serviceType: string;
  service: string;
  expertise: string;
  sourceLanguage: string;
  targetLanguage: string;
  unit: string;
  unitPrice: number;
  priceStatus: string;
  effectiveDate: string;
  note: string;
}
