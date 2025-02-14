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
}
