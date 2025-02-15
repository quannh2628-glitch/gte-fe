import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { MessageService } from 'primeng/api';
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
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbiIsImp0aSI6ImI4M2Q0ZDc5LTY1NjItNDllYS04NDQ3LTk5M2JjZmIzZDZhMSIsImVtYWlsIjoiYXBAZ3RlbG9jYWxpemUuY29tIiwidXNlcm5hbWUiOiJhZG1pbiIsInVyb2xlcyI6IkFETUlOIiwiZXhwIjoxNzM5NjM3MjE5LCJpc3MiOiJodHRwczovL2xvY2FsaG9zdDo3MTI0IiwiYXVkIjoiaHR0cHM6Ly9sb2NhbGhvc3Q6NzEyNCJ9.Krtz7acNpdHf439KQqMKBgrARVNbBFLM3PxCu21sWaw',
          refreshToken: 'CF04758D2BF67BD5AFCA0C92860F1D3D0F4929D796888F8360D728E7ED798B7419A79BFFEC19C437',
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
