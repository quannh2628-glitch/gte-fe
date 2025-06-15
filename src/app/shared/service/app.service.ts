import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { ProfileModel } from '@model/profile.model';
import { HttpService } from '@service/http.service';
import { LocalStorageService } from '@service/local-storage.service';
import { BehaviorSubject, catchError, map, of, tap } from 'rxjs';
import { AppState } from '../state/app.state';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  categoryTypeList$ = new BehaviorSubject<any>([]);
  categoryTypeList: OptionModel[] = [];
  currencyList$ = new BehaviorSubject<any>([]);
  currencyList: OptionModel[] = [];

  constructor(
    private http: HttpService,
    private router: Router,
    private localstorageService: LocalStorageService,
    private appState: AppState,
  ) {
    this.categoryTypeList$.subscribe((res) => {
      this.categoryTypeList = res;
    });
  }

  getCategoryTypeList() {
    if (this.categoryTypeList.length == 0) {
      this.http.get('category/type').subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.categoryTypeList$.next((res.data || []).map((i: any) => ({ label: i.name, value: i.id })));
        }
      });
    }
  }

  getCurrencyList() {
    if (this.currencyList.length == 0) {
      this.http.get('currency').subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.currencyList$.next((res.data || []).map((i: any) => ({ label: i.name, value: i.id })));
        }
      });
    }
  }

  userProfile() {
    return this.http.get('profile').pipe(
      tap((res: ApiResponseModel) => {
        if (!res.succeeded) {
          this.router.navigate(['auth/login']);
          return;
        }
        const userProfile = res.data as ProfileModel;
        this.localstorageService.setEngName(userProfile.engName);
        this.localstorageService.setPermissions((userProfile.permissions || []).map((item) => item.code));
        this.localstorageService.setAvatar(userProfile.avatarUrl);
        const user = this.localstorageService.getUser();
        if (user) {
          this.appState.setProfile(user);
          console.log(user);
        }
      }),
      catchError((err: any) => {
        this.router.navigate(['auth/login']);
        return of();
      }),
      map(() => void 0),
    );
  }
}
