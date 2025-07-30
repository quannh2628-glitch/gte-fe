import { FileModel } from '@model/file.model';

export interface RequestResultTableModel {
  id: string;
  supplierCode: string;
  fullName: string;
  service: string;
  rate: number;
  currency: string;
  unit: string;
  dailyCapacity: string;
  taskType: number;
  vmNote: string;
  attachment?: FileModel;
}

export interface RequestResultItemModel {
  id: string;
  resourceRequestId: string;
  taskType: number;
  supplierId: string;
  supplierName: string;
  supplierCode: string;
  serviceId: string;
  rate: number;
  rateUnit: number;
  currencyId: string;
  dailyCapacity: string;
  vmNote: string;
  attachment: FileModel;
}

export interface CompleteRequestModel {
  resourceRequestId: string;
  feedback: string;
  communicationRate: number;
  deadlineComplianceRate: number;
  deliverablesQualityRate: number;
  overallPoint: number;
}
