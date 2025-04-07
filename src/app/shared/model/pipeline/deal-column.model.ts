import { DealCardModel } from '@model/pipeline/deal-card.model';

export interface DealColumnModel {
  key: string;
  label: string;
  data: DealCardModel[];
}
