import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const LeadTrackingTableColumns: TableColumModel[] = [
  { field: 'index', label: 'No', type: ColumnType.Text },
  {
    field: 'leadId',
    label: 'Lead ID',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
  },
  {
    field: 'leadName',
    label: 'Lead Name',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
  },
  {
    field: 'compSize',
    label: 'Comp Size',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: '1-10', value: '1-10' },
      { checked: false, label: '11-50', value: '11-50' },
      { checked: false, label: '51-200', value: '51-200' },
      { checked: false, label: 'None', value: 'None' }
    ],
  },
  {
    field: 'entity',
    label: 'Entity',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: 'VN', value: 'VN' },
      { checked: false, label: 'SG', value: 'SG' },
      { checked: false, label: 'UK', value: 'UK' },
      { checked: false, label: 'US', value: 'US' }
    ],
  },
  {
    field: 'leadCategory',
    label: 'Lead Category',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: 'QL', value: 'QL' },
      { checked: false, label: 'UL', value: 'UL' }
    ],
  },
  {
    field: 'leadSource',
    label: 'Lead Source',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: 'MKT', value: 'MKT' },
      { checked: false, label: 'Comp', value: 'Comp' },
      { checked: false, label: 'Sales', value: 'Sales' }
    ],
  },
  {
    field: 'leadStage',
    label: 'Lead Stage',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: 'New', value: 'New' },
      { checked: false, label: 'Discussing', value: 'Discussing' },
      { checked: false, label: 'None', value: 'None' }
    ],
  },
  {
    field: 'leadScore',
    label: 'Lead Score',
    type: ColumnType.Number,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [
      { checked: false, label: '1', value: 1 },
      { checked: false, label: '2', value: 2 },
      { checked: false, label: '3', value: 3 },
      { checked: false, label: '4', value: 4 },
      { checked: false, label: '5', value: 5 }
    ],
  },
  {
    field: 'handledBy',
    label: 'Handled By',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
  },
  {
    field: 'action',
    label: 'Action',
    type: ColumnType.Template,
  }
];
