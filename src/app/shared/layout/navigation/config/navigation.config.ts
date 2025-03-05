import { NavigationRouter } from '@enum/navigation.enum';
import { MenuItemModel } from '@model/navigation/menu-item.model';

export const NAVIGATION_MENU: MenuItemModel[] = [
  {
    label: 'System Data',
    icon: 'list',
    isOpen: true,
    role: [],
    items: [
      { label: 'Company Data', icon: '', link: NavigationRouter.CompanyData, role: [] },
      { label: 'Category Management', icon: '', link: NavigationRouter.Category, role: [] },
      { label: 'Currency Management', icon: '', link: NavigationRouter.Currency, role: [] },
      { label: 'Task Management', icon: '', link: NavigationRouter.Task, role: [] },
      { label: 'VP Notifications', icon: '', link: NavigationRouter.VPAnnouncement, role: [] },
      { label: 'Log Management', icon: '', link: 'holiday-management', role: [] },
    ],
  },
];
