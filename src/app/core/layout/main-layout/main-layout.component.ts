import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PermissionModel } from '@model/permission/permission.model';
import { ProfileModel } from '@model/profile.model';
import { LoadingService } from '@service/loading.service';
import { LocalStorageService } from '@service/local-storage.service';
import { UserService } from '@service/user.service';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Observable } from 'rxjs';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [SharedModule, RouterOutlet, Toast, ConfirmDialog],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent implements OnInit {
  loading$: Observable<boolean>;
  toggleMenu = false;
  constructor(
    private userService: UserService,
    private loadingService: LoadingService,
    private activatedRoute: ActivatedRoute,
    private localStorageService: LocalStorageService,
  ) {
    this.loading$ = this.loadingService.loading$;
  }

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe((params) => {
      const token = params.get('token');
      if (token) {
        this.localStorageService.setUser({ jwToken: token } as any);
        this.userService.getProfile().subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            const profile = res.data as ProfileModel;
            this.localStorageService.setUser({
              userName: profile.email,
              jwToken: token,
              avatarUrl: profile.avatarUrl,
              permissions: profile.permissions.map((item: PermissionModel) => item.code),
              refreshToken: '',
            });
          }
        });
      }
    });
  }

  onToggle() {
    this.toggleMenu = !this.toggleMenu;
  }
}
