import { PermissionModel } from '@model/permission/permission.model';

export interface ProfileModel {
  id: string;
  engName: string;
  code: string;
  shortName: string;
  avatarUrl: string;
  phoneNumber: string;
  email: string;
  emailPassword: string;
  department: string;
  title: string;
  signature: string;
  permissions: PermissionModel[];
  roles: string[];
  hasTeamLeadPermission: boolean;
}
