import { Component } from '@angular/core';

@Component({
  selector: 'app-client-invoicing-form',
  templateUrl: './client-invoicing-form.component.html',
  styleUrl: './client-invoicing-form.component.scss',
})
export class ClientInvoicingFormComponent {
  showRatingForm = false;
  showLog = false;
  showHistory = false;
  onAddRating() {
    this.showRatingForm = true;
  }

  onShowLog() {
    this.showLog = true;
  }

  onShowHistory() {
    this.showHistory = true;
  }
}
