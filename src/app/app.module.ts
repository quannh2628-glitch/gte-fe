import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { providePrimeNG } from 'primeng/config';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { LocalStorageService } from './shared/service/local-storage.service';

export function initializeApp(localStorage: LocalStorageService) {
  return (): Promise<any> => {
    return of()
      .toPromise()
      .then((res) => {
        localStorage.setUser({} as any);
      });
  };
}

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutes],
  providers: [
    LocalStorageService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [LocalStorageService],
      multi: true,
    },
    providePrimeNG({ theme: { preset: Aura } }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
