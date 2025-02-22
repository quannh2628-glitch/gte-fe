import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IconField, IconFieldModule } from 'primeng/iconfield';
import { InputIcon, InputIconModule } from 'primeng/inputicon';
import { SharedModule } from '../shared/shared.module';
import { LoginComponent } from './feature/login/login.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';

@NgModule({
  declarations: [LoginComponent],
  imports: [
    SharedModule,
    RouterModule.forChild([
      {
        path: 'login',
        component: LoginComponent,
      },
    ]),
    AuthLayoutComponent,
  ],
  exports: [],
  providers: [],
})
export class CoreModule {}
