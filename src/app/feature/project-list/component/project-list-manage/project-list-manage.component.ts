import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';

@Component({
  selector: 'app-project-list-manage',
  templateUrl: './project-list-manage.component.html',
  styleUrl: './project-list-manage.component.scss',
  providers: [CreateDropdownService],
})
export class ProjectListManageComponent {
  buttonType = ButtonType;
  showForm = false;
  constructor(
    private activatedRoute: ActivatedRoute,
    private createDropdownService: CreateDropdownService,
  ) {
    const createDropdown = this.activatedRoute.snapshot.data['createDropdown'];
    this.createDropdownService.setCreateDropdown(createDropdown);
  }
  onCreate() {
    this.showForm = true;
  }
}
