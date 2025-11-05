import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const ResourceRequestTableColumns: TableColumModel[] = [
  {
    field: 'requestID',
    label: 'Request ID',
    type: ColumnType.Text,
    width: '150px',
    filterable: true,
    filterType: FilterTypeEnum.Contains,
  },
  {
    field: 'status',
    label: 'Status',
    type: ColumnType.Text,
    width: '150px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },

  {
    field: 'vm',
    label: 'VM',
    type: ColumnType.Text,
    minWidth: '150px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },

  {
    field: 'requestor',
    label: 'Requestor',
    type: ColumnType.Text,
    width: '180px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },

  {
    field: 'sourceLanguage',
    label: 'Source',
    type: ColumnType.Text,
    width: '180px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },

  {
    field: 'targetLanguage',
    label: 'Target',
    type: ColumnType.Text,
    width: '180px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },

  {
    field: 'service',
    label: 'Service',
    type: ColumnType.Text,
    width: '150px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },

  {
    field: 'dateOfRequestString',
    label: 'Date of Req',
    type: ColumnType.Text,
    width: '200px',
    filterable: true,
    filterType: FilterTypeEnum.FromTo,
  },

  {
    field: 'deadlineString',
    label: 'Deadline',
    type: ColumnType.Text,
    width: '200px',
    filterable: true,
    filterType: FilterTypeEnum.FromTo,
  },

  {
    field: 'requestType',
    label: 'Request Type',
    type: ColumnType.Text,
    width: '150px',
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
  },
];

export const StatusDraft = 'Draft';
export const StatusConfirmationPending = 'Confirmation Pending';
export const StatusInProgress = 'In Progress';
export const StatusCancelled = 'Cancelled';
export const StatusPartiallyDeliver = 'Partially Deliver';
export const StatusFullDeliver = 'Fully Deliver';
export const StatusNoResources = 'No Resources';
export const StatusCompleted = 'Completed';
export const ActionDuplicate = 'Duplicate';
export const ActionCancel = 'Cancel';
export const ActionClaim = 'Claim';
export const ActionAssign = 'Assign';
export const ActionComplete = 'Complete';
export const ActionShowRate = 'ShowRate';
export const ActionRules = {
  [ActionDuplicate]: [
    StatusDraft,
    StatusConfirmationPending,
    StatusInProgress,
    StatusPartiallyDeliver,
    StatusFullDeliver,
    StatusNoResources,
    StatusCompleted,
  ],
  [ActionCancel]: [StatusDraft, StatusConfirmationPending, StatusInProgress],
  [ActionClaim]: [StatusConfirmationPending, StatusInProgress],
  [ActionAssign]: [StatusConfirmationPending, StatusInProgress],
  [ActionComplete]: [StatusPartiallyDeliver, StatusFullDeliver, StatusNoResources, StatusCompleted],
  [ActionShowRate]: [StatusCompleted],
};
