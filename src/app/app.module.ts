import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import Aura from '@primeng/themes/lara';
import { providePrimeNG } from 'primeng/config';
import { AppComponent } from './app.component';
import { AppRoutes } from './app.routes';
import { HeaderComponent } from './shared/layout/header/header.component';
import { NavigationComponent } from './shared/layout/navigation/navigation.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutes, HeaderComponent, NavigationComponent],
  providers: [providePrimeNG({ theme: { preset: Aura } })],
  bootstrap: [AppComponent],
})
export class AppModule {}
