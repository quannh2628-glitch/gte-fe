import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';

@Component({
  selector: 'app-manage-filter',
  templateUrl: './manage-filter.component.html',
  styleUrl: './manage-filter.component.scss',
})
export class ManageFilterComponent {
  buttonType = ButtonType;
  showMoreFilter = false;

  onToggleMoreFilter() {
    this.showMoreFilter = !this.showMoreFilter;
  }
}
