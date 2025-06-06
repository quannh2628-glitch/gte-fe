import { Injectable, signal } from '@angular/core';
import { UserModel } from '@model/base/user.model';

@Injectable({
  providedIn: 'root',
})
export class AppState {
  openNav = signal<boolean>(true);

  toggleNav() {
    const current = this.openNav();
    this.openNav.set(!current);
  }

  profile = signal<UserModel | null>(null);

  setProfile(profile: UserModel | null): void {
    if (profile) {
      this.profile.set(profile);
    }
  }
}
