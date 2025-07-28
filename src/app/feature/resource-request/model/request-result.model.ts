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
}
