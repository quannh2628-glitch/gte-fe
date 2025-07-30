export interface UserModel {
  id: string;
  userName: string;
  avatarUrl: string;
  jwToken: string;
  refreshToken: string;
  engName?: string;
  permissions: string[];
  roles: string[];
  hasTeamLeadPermission: boolean;
}
