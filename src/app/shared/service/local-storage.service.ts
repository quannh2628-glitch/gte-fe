import { Injectable } from '@angular/core';
import { UserModel } from '@model/base/user.model';

export const USER = 'user';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  setUser(user: UserModel) {
    localStorage.setItem(USER, JSON.stringify(user));
  }

  setPermissions(permissions: string[]) {
    const user = this.getUser();
    if (user) {
      user.permissions = permissions;
      this.setUser(user);
    }
  }

  setAvatar(avatarUrl: string) {
    const user = this.getUser();
    if (user) {
      user.avatarUrl = avatarUrl;
      this.setUser(user);
    }
  }

  getUser(): UserModel | undefined {
    const strUser = localStorage.getItem(USER);
    if (!strUser) {
      return undefined;
    }
    return JSON.parse(strUser);
  }

  removeUser() {
    localStorage.removeItem(USER);
  }

  getJWTToken(): string {
    const user = this.getUser();
    return user ? user.jwToken : '';
  }

  getPermissions(): string[] {
    const user = this.getUser();
    return user ? user.permissions : [];
  }

  setEngName(engName: string) {
    const user = this.getUser();
    if (user) {
      user.engName = engName;
      this.setUser(user);
    }
  }

  setId(id: string) {
    const user = this.getUser();
    if (user) {
      user.id = id;
      this.setUser(user);
    }
  }

  setHasTeamLeadPermission(hasTeamLeadPermission: boolean) {
    const user = this.getUser();
    if (user) {
      user.hasTeamLeadPermission = hasTeamLeadPermission;
      this.setUser(user);
    }
  }
}
