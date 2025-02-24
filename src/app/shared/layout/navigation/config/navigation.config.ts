import { NavigationRouter } from '@enum/navigation.enum';
import { MenuItemModel } from '@model/navigation/menu-item.model';

export const NAVIGATION_MENU: MenuItemModel[] = [
  {
    label: 'System Data',
    icon: 'list',
    isOpen: true,
    role: [],
    items: [
      { label: 'Company Data', icon: '', link: 'company-data', role: [] },
      { label: 'Category Management', icon: '', link: NavigationRouter.Category, role: [] },
      { label: 'Currency Management', icon: '', link: NavigationRouter.Currency, role: [] },
      { label: 'Task Management', icon: '', link: 'account-management', role: [] },
      { label: 'VP Notifications', icon: '', link: 'working-mode-management', role: [] },
      { label: 'Log Management', icon: '', link: 'holiday-management', role: [] },
      { label: 'Department Management', icon: '', link: NavigationRouter.Department, role: [] },
      { label: 'Role Management', icon: '', link: NavigationRouter.Role, role: [] }
    ],
  },
];
