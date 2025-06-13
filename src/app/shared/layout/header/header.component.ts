import { Component, effect, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { PageTitle } from '@enum/navigation.enum';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { LocalStorageService } from '@service/local-storage.service';
import { filter } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AppState } from '../../state/app.state';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  appState = inject(AppState);
  user?: UserModel;
  showProfile = false;
  pageTitle = '';

  constructor(
    private localStorageService: LocalStorageService,
    private dialogService: ConfirmDialogService,
    private router: Router,
    private titleService: Title,
  ) {
    this.user = this.localStorageService.getUser();
    effect(() => {
      const profile = this.appState.profile();
      if (profile) {
        this.user = profile;
      }
    });
  }

  ngOnInit(): void {
    const url = this.router.url;
    const pathArr = url.split('/');
    PageTitle.forEach((item: any) => {
      if (pathArr?.length > 1 && item.router === pathArr[1]) {
        this.pageTitle = item.title;
        this.titleService.setTitle(`${this.pageTitle}`);
      }
    });
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      const url = event.url;
      const pathArr = url.split('/');
      PageTitle.forEach((item: any) => {
        if (pathArr?.length > 1 && item.router === pathArr[1]) {
          this.pageTitle = item.title;
          this.titleService.setTitle(`${this.pageTitle}`);
        }
      });
    });
  }

  onOpenProfile() {
    this.showProfile = true;
  }

  onLogout() {
    this.dialogService.confirm(
      'Are you sure to you want to logout?',
      () => {
        this.localStorageService.removeUser();
        this.router.navigate(['/auth/login']);
      },
      () => {},
    );
  }

  get serverUrl() {
    return environment.server;
  }
}
