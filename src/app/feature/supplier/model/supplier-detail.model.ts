export interface SupplierDetailModel {
  id: string;
  isApproved: boolean;
  availability: number;
  fullName: string;
  shortName: string;
  code: string;
  dob: string;
  gender: number;
  contactPoint: string;
  location: number;
  address: string;
  nationality: number;
  nativeLanguageId: number;
  taxCode: string;
  idNumber: string;
  onboardingDate: string;
  vmInchargeId: string;
  level: number;
  status: number;
  currencyId: string;
  email: string;
  secondEmail: string;
  phoneNumber: string;
  instantMessengers: SupplierInstantModel[];
  catToolIds: string[];
  paymentTerm: number;
  dayType: number;
  lastestBusiness: string;
  businessLicense: string;
  passport: string;
  signedContract: string;
  signedNda: string;
  signedLda: string;
  lastestCv: string;
  blindcv: string;
  degreeCertificates: string;
}

export interface SupplierInstantModel {
  contactType: string;
  contactContent: string;
}
