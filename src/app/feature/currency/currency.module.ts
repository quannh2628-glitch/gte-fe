import { NgForOf, NgIf } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { DatePicker, DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputText, InputTextModule } from 'primeng/inputtext';
import { SharedModule } from '../../shared/shared.module';
import { CurrencyFormComponent } from './component/currency-form/currency-form.component';
import { CurrencyLogComponent } from './component/currency-log/currency-log.component';
import { CurrencyManageComponent } from './component/currency-manage/currency-manage.component';
import { CurrencyRateFormComponent } from './component/currency-rate-form/currency-rate-form.component';

@NgModule({
  declarations: [CurrencyManageComponent, CurrencyFormComponent, CurrencyRateFormComponent],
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
    InputTextModule,
    InputNumberModule,
    NgForOf,
    DatePicker,
    DatePickerModule,
    CurrencyLogComponent,
  ],
  providers: [],
  bootstrap: [],
  exports: [],
})
export class CurrencyModule {}
