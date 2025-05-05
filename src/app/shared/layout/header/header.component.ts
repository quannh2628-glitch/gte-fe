import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserModel } from '@model/base/user.model';
import { LocalStorageService } from '@service/local-storage.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  user?: UserModel;
  showProfile = false;

  constructor(
    private localStorageService: LocalStorageService,
    private router: Router,
  ) {
    this.user = this.localStorageService.getUser();
  }

  onOpenProfile() {
    this.showProfile = true;
  }

  onLogout() {
    this.localStorageService.removeUser();
    this.router.navigate(['/auth/login']);
  }

  get serverUrl() {
    return environment.server;
  }
}
