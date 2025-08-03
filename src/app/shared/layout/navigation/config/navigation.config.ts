import { NavigationRouter } from '@enum/navigation.enum';
import { PermissionEnum } from '@enum/permission.enum';
import { MenuItemModel } from '@model/navigation/menu-item.model';

export const NAVIGATION_MENU: MenuItemModel[] = [
  {
    label: 'CRM',
    icon: 'nav-crm',
    isOpen: false,
    permission: [PermissionEnum.CRM_CLI_VIEW, PermissionEnum.CRM_LEAD_VIEW, PermissionEnum.CRM_PIPE_VIEW],
    items: [
      // { label: 'Performance', icon: '', link: NavigationRouter.CompanyData, role: [] },
      { label: 'Clients', icon: '', link: NavigationRouter.Client, permission: [PermissionEnum.CRM_CLI_VIEW] },
      {
        label: 'Lead Tracking',
        icon: '',
        link: NavigationRouter.LeadTracking,
        permission: [PermissionEnum.CRM_LEAD_VIEW],
      },
      // { label: 'Portfolio', icon: '', link: NavigationRouter.Task, role: [] },
      { label: 'Pipeline', icon: '', link: NavigationRouter.Pipeline, permission: [PermissionEnum.CRM_PIPE_VIEW] },
    ],
  },
  {
    label: 'VM',
    icon: 'nav-vm',
    isOpen: false,
    permission: [PermissionEnum.VENDOR_SUP_VIEW, PermissionEnum.VENDOR_REQ_VIEW],
    items: [
      { label: 'Supplier DB', icon: '', link: NavigationRouter.Supplier, permission: [PermissionEnum.VENDOR_SUP_VIEW] },
      {
        label: 'Resource Request',
        icon: '',
        link: NavigationRouter.ResourceRequest,
        permission: [PermissionEnum.VENDOR_REQ_VIEW],
      },
      // { label: 'Send Email', icon: '', link: NavigationRouter.Currency, role: [] },
      // { label: 'Resource Request', icon: '', link: NavigationRouter.Task, role: [] },
    ],
  },
  {
    label: 'IH TMS',
    icon: 'nav-ih',
    isOpen: false,
    permission: [],
    items: [
      // { label: 'Dashboard', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'Job List', icon: '', link: NavigationRouter.Category, role: [] },
      // { label: 'Report', icon: '', link: NavigationRouter.Currency, role: [] },
    ],
  },
  {
    label: 'Project',
    icon: 'nav-prj',
    isOpen: false,
    permission: [PermissionEnum.PRJ_LIST_VIEW],
    items: [
      { label: 'Project List', icon: '', link: NavigationRouter.Project, permission: [PermissionEnum.PRJ_LIST_VIEW] },
      // { label: 'New Project', icon: '', link: NavigationRouter.Category, role: [] },
      { label: 'PM Availability', icon: '', link: NavigationRouter.PMAvailability, permission: [PermissionEnum.PRJ_LIST_VIEW] },
    ],
  },
  {
    label: 'Finance',
    icon: 'nav-finance',
    isOpen: false,
    permission: [],
    items: [
      // { label: 'Quote List', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'Add Quote', icon: '', link: NavigationRouter.Category, role: [] },
    ],
  },
  {
    label: 'Accounting',
    icon: 'nav-accounting',
    isOpen: false,
    permission: [],
    items: [
      // { label: 'Accounting Receivable', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'Accounting Payable', icon: '', link: NavigationRouter.Category, role: [] },
      // { label: 'Translator Invoice', icon: '', link: NavigationRouter.Category, role: [] },
    ],
  },
  {
    label: 'Report',
    icon: 'nav-report',
    isOpen: false,
    permission: [],
    items: [
      // { label: 'MKT', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'Client', icon: '', link: NavigationRouter.Category, role: [] },
      // { label: 'Project', icon: '', link: NavigationRouter.Category, role: [] },
      // { label: 'Vendor Management', icon: '', link: NavigationRouter.Category, role: [] },
    ],
  },

  {
    label: 'System Data',
    icon: 'nav-sys',
    isOpen: false,
    permission: [
      PermissionEnum.SYS_STAFF_VIEW,
      PermissionEnum.SYS_ENT_VIEW,
      PermissionEnum.SYS_CTGY_VIEW,
      PermissionEnum.SYS_CURR_VIEW,
      PermissionEnum.SYS_VPA_VIEW,
    ],
    items: [
      {
        label: 'Company Data',
        icon: '',
        link: NavigationRouter.CompanyData,
        permission: [PermissionEnum.SYS_STAFF_VIEW, PermissionEnum.SYS_ENT_VIEW],
      },
      {
        label: 'Category Management',
        icon: '',
        link: NavigationRouter.Category,
        permission: [PermissionEnum.SYS_CTGY_VIEW],
      },
      {
        label: 'Currency Management',
        icon: '',
        link: NavigationRouter.Currency,
        permission: [PermissionEnum.SYS_CURR_VIEW],
      },
      { label: 'Task Management', icon: '', link: NavigationRouter.Task, permission: [PermissionEnum.SYS_TASK_VIEW] },
      {
        label: 'VP Notifications',
        icon: '',
        link: NavigationRouter.VPAnnouncement,
        permission: [PermissionEnum.SYS_VPA_VIEW],
      },
      // { label: 'Log Management', icon: '', link: 'holiday-management', role: [] },
    ],
  },
];
