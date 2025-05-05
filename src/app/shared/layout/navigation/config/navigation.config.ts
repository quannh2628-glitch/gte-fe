import { NavigationRouter } from '@enum/navigation.enum';
import { MenuItemModel } from '@model/navigation/menu-item.model';

export const NAVIGATION_MENU: MenuItemModel[] = [
  {
    label: 'CRM',
    icon: 'nav-crm',
    isOpen: false,
    role: [],
    items: [
      // { label: 'Performance', icon: '', link: NavigationRouter.CompanyData, role: [] },
      { label: 'Clients', icon: '', link: NavigationRouter.Client, role: [] },
      { label: 'Lead Tracking', icon: '', link: NavigationRouter.LeadTracking, role: [] },
      // { label: 'Portfolio', icon: '', link: NavigationRouter.Task, role: [] },
      { label: 'Pipeline', icon: '', link: NavigationRouter.Pipeline, role: [] },
    ],
  },
  {
    label: 'VM',
    icon: 'nav-vm',
    isOpen: false,
    role: [],
    items: [
      // { label: 'Find Supplier', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'Add Supplier', icon: '', link: NavigationRouter.Category, role: [] },
      // { label: 'Send Email', icon: '', link: NavigationRouter.Currency, role: [] },
      // { label: 'Resource Request', icon: '', link: NavigationRouter.Task, role: [] },
    ],
  },
  {
    label: 'IH TMS',
    icon: 'nav-ih',
    isOpen: false,
    role: [],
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
    role: [],
    items: [
      // { label: 'Project List', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'New Project', icon: '', link: NavigationRouter.Category, role: [] },
      // { label: 'Job List', icon: '', link: NavigationRouter.Category, role: [] },
    ],
  },
  {
    label: 'Finance',
    icon: 'nav-finance',
    isOpen: false,
    role: [],
    items: [
      // { label: 'Quote List', icon: '', link: NavigationRouter.CompanyData, role: [] },
      // { label: 'Add Quote', icon: '', link: NavigationRouter.Category, role: [] },
    ],
  },
  {
    label: 'Accounting',
    icon: 'nav-accounting',
    isOpen: false,
    role: [],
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
    role: [],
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
    isOpen: true,
    role: [],
    items: [
      { label: 'Company Data', icon: '', link: NavigationRouter.CompanyData, role: [] },
      { label: 'Category Management', icon: '', link: NavigationRouter.Category, role: [] },
      { label: 'Currency Management', icon: '', link: NavigationRouter.Currency, role: [] },
      { label: 'Task Management', icon: '', link: NavigationRouter.Task, role: [] },
      { label: 'VP Notifications', icon: '', link: NavigationRouter.VPAnnouncement, role: [] },
      // { label: 'Log Management', icon: '', link: 'holiday-management', role: [] },
    ],
  },
];
