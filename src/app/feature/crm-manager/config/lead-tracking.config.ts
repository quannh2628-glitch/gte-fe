import { ColumnType, FilterTypeEnum } from '@enum/column.type';
import { TableColumModel } from '@model/base/table-colum.model';

export const LeadTrackingTableColumns: TableColumModel[] = [
  {
    field: 'index',
    label: 'No.',
    type: ColumnType.Number,
    width: '60px',
    frozen: true,
    frozenAlign: 'left',
    left: '0'
  },
  {
    field: 'code',
    label: 'Lead ID',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
    width: '100px',
    frozenAlign: 'left',
    left: '60px'
  },
  {
    field: 'companyName',
    label: 'Lead Name',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
    width: '180px',
    frozenAlign: 'left',
    left: '160px'
  },
  {
    field: 'companySize',
    label: 'Company Size',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
    width: '120px'
  },
  {
    field: 'entity',
    label: 'Entity',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
    width: '100px'
  },
  {
    field: 'leadCategory',
    label: 'Lead Category',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
    width: '120px'
  },
  {
    field: 'leadSource',
    label: 'Lead Source',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
    width: '120px'
  },
  {
    field: 'leadStage',
    label: 'Lead Stage',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
    width: '120px'
  },
  {
    field: 'leadScore',
    label: 'Lead Score',
    type: ColumnType.Number,
    filterable: true,
    filterType: FilterTypeEnum.Dropdown,
    filterData: [],
    width: '100px'
  },
  {
    field: 'handledBy',
    label: 'Handled By',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
    width: '120px'
  },
  {
    field: 'industry',
    label: 'Industry',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
    width: '150px'
  },
  {
    field: 'contactPersons',
    label: 'Contact Persons',
    type: ColumnType.Text,
    filterable: false,
    width: '180px'
  },
  {
    field: 'emails',
    label: 'Emails',
    type: ColumnType.Text,
    filterable: false,
    width: '200px'
  },
  {
    field: 'country',
    label: 'Country',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
    width: '120px'
  },
  {
    field: 'createdBy',
    label: 'Created By',
    type: ColumnType.Text,
    filterable: true,
    filterType: FilterTypeEnum.Contains,
    width: '120px'
  },
  {
    field: 'onboardingDate',
    label: 'Onboarding Date',
    type: ColumnType.Text,
    filterable: false,
    width: '140px'
  },
  {
    field: 'clientId',
    label: 'Client ID',
    type: ColumnType.Text,
    filterable: false,
    width: '120px'
  },
  {
    field: 'action',
    label: 'Action',
    type: ColumnType.Template,
    width: '80px',
    frozen: true,
    frozenAlign: 'right',
    right: '0'
  }
];
