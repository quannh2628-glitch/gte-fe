import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { LocalStorageService } from '@service/local-storage.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { AuthInterceptor } from './shared/interceptor/auth.interceptor';

export function initializeApp(localStorage: LocalStorageService) {
  return (): Promise<any> => {
    return of()
      .toPromise()
      .then((res) => {
        localStorage.setUser({
          userName: 'admin',
          roles: ['ADMIN'],
          avatarUrl: null,
          jwToken:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImp0aSI6IjFhZGI0ZTI1LTZhYjctNGJmNS1hNGFlLTQxM2I3ZjgwNWJjYiIsImVtYWlsIjoiYXBAZ3RlbG9jYWxpemUuY29tIiwidXNlcm5hbWUiOiJhZG1pbiIsInVyb2xlcyI6IkFETUlOIiwiZXhwIjoxNzM5NzI1MzkwLCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo3MTI0IiwiYXVkIjoiaHR0cHM6Ly9sb2NhbGhvc3Q6NzEyNCJ9.btX5GjomId-Z7IShliyvQi-K2H_xPPfS64cpgziMeYk',
          refreshToken: '4F76AD00F047B5890C9AFF6DBE54E69F8490B1F67478868A33EA01948AFC5387D773C065FC76515C',
        } as any);
      });
  };
}

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutes, HttpClientModule],
  providers: [
    LocalStorageService,
    MessageService,
    ConfirmationService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [LocalStorageService],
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
