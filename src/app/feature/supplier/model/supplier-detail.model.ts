import { FileModel } from '@model/file.model';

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
  lastestBusiness?: FileModel;
  businessLicense?: FileModel;
  passport?: FileModel;
  signedContract?: FileModel;
  signedNda?: FileModel;
  signedSla?: FileModel;
  lastestCv?: FileModel;
  blindcv?: FileModel;
  degreeCertificates?: FileModel;
}

export interface SupplierInstantModel {
  contactType: string;
  contactContent: string;
}

export interface PerformanceServiceModel {
  chartData: [
    {
      rating: number;
      averageRating: number;
    },
  ];
  averageRating: number;
}

export interface PerformanceQualityModel {
  chartData: [
    {
      rating: number;
      averageRating: number;
    },
  ];
  averageRating: number;
}

export interface PerformanceTestResultModel {
  latestScore: string;
  latestResult: string;
}

export interface PerformanceCompletedTasksModel {
  totalTasks: number;
  timelyDeliveryScore: number;
}

export interface SupplierPerformanceModel {
  service: PerformanceServiceModel;
  quality: PerformanceQualityModel;
  testResult: PerformanceTestResultModel;
  completedTasks: PerformanceCompletedTasksModel;
}
