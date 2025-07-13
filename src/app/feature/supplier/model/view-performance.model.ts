export interface PerTestResultModel {
  id: string;
}

export interface PerVMNoteModel {
  id: string;
  index: number;
  createdBy: string;
  createdDate: string;
  sourceLanguage: string;
  targetLanguage: string;
  domain: string;
  content: string;
}

export interface PerAMPMNoteModel {
  id: string;
  index: number;
  createdBy: string;
  createdDate: string;
  sourceLanguage: string;
  targetLanguage: string;
  domain: string;
  content: string;
}
