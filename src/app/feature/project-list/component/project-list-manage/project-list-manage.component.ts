import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';

@Component({
  selector: 'app-project-list-manage',
  templateUrl: './project-list-manage.component.html',
  styleUrl: './project-list-manage.component.scss',
})
export class ProjectListManageComponent {
  buttonType = ButtonType;
  showForm = false;

  onCreate() {
    this.showForm = true;
  }
}
