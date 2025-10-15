import { FileModel } from '@model/file.model';

export interface TaskTableModel {
  id: string;
  index: number;
  code: string;
  supplierName: string;
  assigner: string;
  quantity: string;
  unit: string;
  statusName: string;
  status: number;
  autoNextStep: boolean;
  hasNextStep: boolean;
  deadlineString: string;
}
export interface WorkflowDeadlineModel {
  id: string;
  deadline: string;
  deadlineTimezone: string;
  deliveryTime: string;
  deliveryTimezone: string;
  volumeToDeadline: number;
  note: string;
}
export interface TaskDetailModel {
  title: string;
  statusName: string;
  status: number;
  languagePair: string;
  previousWorkflowId: string;
  ho: string;
  hb: string;
  hoTimezone: string;
  hbTimezone: string;
  translatorId: string;
  translator: string;
  serviceId: string;
  taskTypeId: string;
  unitPrice: number;
  currencyId: string;
  currency: string;
  unit: string;
  quantity: number;
  requiredDeliverablesIds: string[];
  catToolIds: string[];
  domainIds: string[];
  uploadType: number;
  fileLocation: string;
  fileComponent: string;
  instruction: string;
  isAborted: boolean;
  workflowDeadlines: WorkflowDeadlineModel[];
  workflowOthers: FileModel[];
  workflowReferences: FileModel[];
  workflowWorkings: FileModel[];
}

export interface ProjectLangPairModel {
  sourceLanguage: number;
  targetLanguage: number;
  label: string;
  tasks: { id: string; code: string; checked?: boolean }[];
  checked?: boolean;
}
