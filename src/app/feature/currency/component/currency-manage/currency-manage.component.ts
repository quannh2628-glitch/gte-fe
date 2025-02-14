import { Component } from '@angular/core';

@Component({
  selector: 'app-currency-manage',
  templateUrl: './currency-manage.component.html',
  styleUrl: './currency-manage.component.scss',
})
export class CurrencyManageComponent {
  showCurrencyForm = false;

  onAddCurrency() {
    this.showCurrencyForm = true;
  }
}
