import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { PageTitle } from '@enum/navigation.enum';
import { UserModel } from '@model/base/user.model';
import { LocalStorageService } from '@service/local-storage.service';
import { filter } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  user?: UserModel;
  showProfile = false;
  pageTitle = '';

  constructor(
    private localStorageService: LocalStorageService,
    private activatedRouter: ActivatedRoute,
    private router: Router,
  ) {
    this.user = this.localStorageService.getUser();
  }

  ngOnInit(): void {
    const url = this.router.url;
    PageTitle.forEach((item: any) => {
      if (`/${item.router}` === url) {
        this.pageTitle = item.title;
      }
    });
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      const url = event.url;
      PageTitle.forEach((item: any) => {
        if (`/${item.router}` === url) {
          this.pageTitle = item.title;
        }
      });
    });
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
