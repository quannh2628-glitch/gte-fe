export interface UserModel {
  userName: string;
  avatarUrl: string;
  jwToken: string;
  refreshToken: string;
  engName?: string;
  permissions: string[];
  roles: string[];
}
