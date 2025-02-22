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
}
