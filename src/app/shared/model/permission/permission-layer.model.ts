import { PermissionModel } from '@model/permission/permission.model';

export interface PermissionLayerModel {
  groupName : string;
  permissions : PermissionModel[]
}
