export interface WorkflowTableModel {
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
export interface WorkFlowItemModel {
  id: string;
}

export interface ProjectLangPairModel {
  sourceLanguage: number;
  targetLanguage: number;
  label: string;
}
