import { DealColumnModel } from '@model/pipeline/deal-column.model';

export const PipelineColumnConfig: DealColumnModel[] = [
  { key: 'new', label: 'New', data: [] },
  { key: 'discussing', label: 'Discussing', data: [] },
  { key: 'reminding', label: 'Reminding', data: [] },
  { key: 'undefined_demand', label: 'Undefined Demand', data: [] },
  { key: 'finalizing', label: 'Finalizing', data: [] },
  { key: 'close_won', label: 'Close-Won', data: [] },
  { key: 'close_lost', label: 'Close-Lost', data: [] },
];
