export interface MenuItemModel {
  id?: string;
  label: string;
  icon: string;
  items?: MenuItemModel[];
  link?: string;
  isOpen?: boolean;
  isSelect?: boolean;
  class?: string;
  isLogout?: boolean;
  permission: string[];
  hasPermission?: boolean;
  roles?: string[];
}
