import { Component } from '@angular/core';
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
  constructor(private localStorageService: LocalStorageService) {
    this.user = this.localStorageService.getUser();
  }

  onOpenProfile() {
    this.showProfile = true;
  }

  onLogout() {}

  get serverUrl() {
    return environment.server;
  }
}
