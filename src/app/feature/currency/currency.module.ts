import { NgIf } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { SharedModule } from '../../shared/shared.module';
import { CurrencyFormComponent } from './component/currency-form/currency-form.component';
import { CurrencyManageComponent } from './component/currency-manage/currency-manage.component';

@NgModule({
  declarations: [CurrencyManageComponent, CurrencyFormComponent],
  imports: [
    RouterModule.forChild([
      {
        path: '',
        component: CurrencyManageComponent,
      },
    ]),
    SharedModule,
    Button,
    ReactiveFormsModule,
    NgIf,
    InputText,
  ],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class CurrencyModule {}
