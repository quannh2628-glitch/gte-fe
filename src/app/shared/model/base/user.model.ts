export interface UserModel {
  userName: string;
  avatarUrl: string;
  jwToken: string;
  refreshToken: string;
  permissions: string[];
}
