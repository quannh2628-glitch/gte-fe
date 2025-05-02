import { DealCardModel } from '@model/pipeline/deal-card.model';

export interface DealColumnModel {
  key: string;
  field: string;
  label: string;
  data: DealCardModel[];
  total?: number;
  weighted?: number;
  percent: number;
  order: number;
}
