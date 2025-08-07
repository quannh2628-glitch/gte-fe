import { Component, effect, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { PageTitle } from '@enum/navigation.enum';
import { RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { LocalStorageService } from '@service/local-storage.service';
import { StaffAvailabilityService } from '@service/staff-availability.service';
import { ToastService } from '@service/toast.service';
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
  showAvailabilityForm = false;
  pageTitle = '';

  constructor(
    private staffAvailabilityService: StaffAvailabilityService,
    private localStorageService: LocalStorageService,
    private toastService: ToastService,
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
    this._setPageTitle(this.router.url);
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this._setPageTitle(event.url);
    });

    if (this.canUpdateStatus) {
      this.staffAvailabilityService.getStatus().subscribe((res: ApiResponseModel) => {
        if (!res.succeeded) {
          this.toastService.responseError(res);
          return;
        }
        if (!res.data) {
          this.showAvailabilityForm = true;
        }
      });
    }
  }

  onOpenProfile() {
    this.showProfile = true;
  }

  onLogout() {
    this.dialogService.confirmLogout()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.localStorageService.removeUser();
        this.router.navigate(['/auth/login']);
      }
    });
  }

  onUpdatePMStatus() {
    this.showAvailabilityForm = true;
  }

  private _setPageTitle(url: string) {
    const pathArr = url.split('/');
    PageTitle.forEach((item: any) => {
      if (pathArr?.length > 1 && item.router === pathArr[1]) {
        this.pageTitle = item.title;
        this.titleService.setTitle(`${this.pageTitle}`);
      }
    });
  }

  get canUpdateStatus() {
    const roles = this.user?.roles || [];
    return (
      roles?.includes(RoleEnum.ADMIN) ||
      roles?.includes(RoleEnum.BOM) ||
      roles?.includes(RoleEnum.SALES) ||
      roles?.includes(RoleEnum.AM) ||
      roles?.includes(RoleEnum.PM)
    );
  }
  get serverUrl() {
    return environment.server;
  }
}
