import { DealColumnModel } from '@model/pipeline/deal-column.model';

export const PipelineColumnConfig: DealColumnModel[] = [
  { key: 'new', field: 'newDealList', label: 'New', data: [], percent: 0.1, order: 0 },
  {
    key: 'undefined_demand',
    field: 'undefinedDemandList',
    label: 'Undefined Demand',
    data: [],
    percent: 0.05,
    order: 3,
  },
  { key: 'discussing', field: 'discussingList', label: 'Discussing', data: [], percent: 0.4, order: 1 },
  { key: 'reminding', field: 'remindingList', label: 'Reminding', data: [], percent: 0.05, order: 2 },
  { key: 'finalizing', field: 'finalizingList', label: 'Finalizing', data: [], percent: 0.7, order: 4 },
  { key: 'close_won', field: 'wonList', label: 'Close-Won', data: [], percent: 1, order: 5 },
  { key: 'close_lost', field: 'failedList', label: 'Close-Lost', data: [], percent: 0, order: 6 },
];
