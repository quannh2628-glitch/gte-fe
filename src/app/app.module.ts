import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { providePrimeNG } from 'primeng/config';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { AuthInterceptor } from './shared/interceptor/auth.interceptor';
import { LocalStorageService } from './shared/service/local-storage.service';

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
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImp0aSI6ImU0NWZhMmQ4LWQzZTUtNGYwOS1iY2RhLTRmYTJjZjdmYzlmOCIsImVtYWlsIjoiYXBAZ3RlbG9jYWxpemUuY29tIiwidXNlcm5hbWUiOiJhZG1pbiIsInVyb2xlcyI6IkFETUlOIiwiZXhwIjoxNzM5NTcyMDQyLCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo3MTI0IiwiYXVkIjoiaHR0cHM6Ly9sb2NhbGhvc3Q6NzEyNCJ9.sfHLM4_i2dFrtUIiGiP-Azym29C_HdVOUl-nFRx0nsU',
          refreshToken: 'AD19FF0F21B4544F6A7A8477A8BAF59AFD065D1EDF0B1030F8B7B5556C02BD642F6543C18FF602F8',
        } as any);
      });
  };
}

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutes, HttpClientModule],
  providers: [
    LocalStorageService,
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
