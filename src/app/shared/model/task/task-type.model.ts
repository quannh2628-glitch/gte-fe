export interface TaskTypeModel {
  id: string;
  index: number;
  name: string;
  code: string;
  description: string;
  unit : string;
  unitPerHour: number;
  unitPerTranslationWord: number;
  qualityCriteria: string[];
  serviceCriteria: string[];
}
