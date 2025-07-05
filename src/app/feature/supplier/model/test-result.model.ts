import { FileModel } from '@model/file.model';

export interface TestResultTableModel {
  id: string;
  index: 0;
  createdDate: string;
  createdBy: string;
  sourceLanguage: string;
  targetLanguage: string;
  service: string;
  domain: string;
  result: string;
  lqaer: string;
  lqaForm: FileModel | null;
  vmNote: string;
}

export interface TestResultItemModel {
  id: string;
  translatorId: string;
  sourceLanguageId: number;
  targetLanguageId: number;
  serviceId: string;
  createdDate: string;
  createdBy: string;
  score: number;
  result: number;
  lqaName: string;
  lqaForm: string;
  vmNote: string;
  domainIds: string[];
}
