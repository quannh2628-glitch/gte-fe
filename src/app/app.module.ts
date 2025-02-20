import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { CategoryTypeService } from '@service/category-type.service';
import { LocalStorageService } from '@service/local-storage.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { AuthInterceptor } from './shared/interceptor/auth.interceptor';

export function initializeApp(localStorage: LocalStorageService, categoryTypeService: CategoryTypeService) {
  return (): Promise<any> => {
    return of()
      .toPromise()
      .then((res) => {
        localStorage.setUser({
          userName: 'admin',
          roles: ['ADMIN'],
          avatarUrl: null,
          jwToken:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImp0aSI6IjcwM2E0N2ZhLWVhN2UtNDQ0ZC1hODZjLTBhNjk0ODhmODA1MCIsImVtYWlsIjoiYXBAZ3RlbG9jYWxpemUuY29tIiwidXNlcm5hbWUiOiJhZG1pbiIsInVyb2xlcyI6IkFETUlOIiwiZXhwIjoxNzM5OTA2MzM1LCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo3MTI0IiwiYXVkIjoiaHR0cHM6Ly9sb2NhbGhvc3Q6NzEyNCJ9.DEWFh5rLiQYNkuhpjFMmcjpd8xQzSrZgZKau6LsRVIQ',
          refreshToken: '9930F8425ED5ACC2F4786FA1F44C0AE0615F0F1C6DB08E3F6B7C7B13C6EB2F23B7E90A72F4E93831',
        } as any);
        categoryTypeService.getCategoryTypeList();
      });
  };
}

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, CommonModule, AppRoutes, HttpClientModule],
  providers: [
    LocalStorageService,
    CategoryTypeService,
    MessageService,
    ConfirmationService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [LocalStorageService, CategoryTypeService],
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    providePrimeNG({ theme: { preset: Aura } }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
