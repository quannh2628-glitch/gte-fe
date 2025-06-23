import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { AppService } from '@service/app.service';
import { LocalStorageService } from '@service/local-storage.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { DialogService } from 'primeng/dynamicdialog';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { AuthInterceptor } from './shared/interceptor/auth.interceptor';

export function initializeApp(appService: AppService) {
  return (): Promise<any> => {
    return appService
      .userProfile()
      .toPromise()
      .finally(() => {
        const loader = document.getElementById('pre-loader');
        if (loader) {
          loader.remove();
        }
      });
  };
}

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, CommonModule, AppRoutes, HttpClientModule],
  providers: [
    LocalStorageService,
    AppService,
    MessageService,
    ConfirmationService,
    DialogService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [AppService],
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: false || 'none',
        },
      },
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
