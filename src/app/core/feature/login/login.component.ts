import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ProfileModel } from '@model/profile.model';
import { AuthService } from '@service/auth.service';
import { LocalStorageService } from '@service/local-storage.service';
import { UserService } from '@service/user.service';
import { AppState } from '../../../shared/state/app.state';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  appState = inject(AppState);
  mForm: FormGroup;
  message = '';
  logging = false;
  submitted = false;
  showPassword = false;

  get username() {
    return this.mForm.get('username') as FormControl;
  }

  get password() {
    return this.mForm.get('password') as FormControl;
  }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService,
    private localStorage: LocalStorageService,
    private router: Router,
  ) {
    this.mForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  onLogin() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    this.logging = true;
    this.authService.login(this.username.value, this.password.value).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.localStorage.setUser(res.data);
        this.userService.getProfile().subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            const userProfile = res.data as ProfileModel;
            this.localStorage.setEngName(userProfile.engName);
            this.localStorage.setPermissions((userProfile.permissions || []).map((item) => item.code));
            this.localStorage.setId(userProfile.id);
            this.localStorage.setHasTeamLeadPermission(userProfile.hasTeamLeadPermission);
            const user = this.localStorage.getUser();
            this.appState.setProfile(user!);
          }
          this.router.navigate(['/lead-tracking']);
        });
        return;
      }
      this.logging = false;
      this.message = res.message;
    });
  }

  onChangePasswordType() {
    this.showPassword = !this.showPassword;
  }
}
