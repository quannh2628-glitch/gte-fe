import { Component, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { DepartmentModel } from '@model/company-data/department.model';
import { RoleService } from '@service/role.service';
import { DepartmentTableColumns } from '../../config/department.config';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrl: './department.component.scss',
})
export class DepartmentComponent implements OnInit {
  data: DepartmentModel[] = [];
  columns = DepartmentTableColumns;
  selectedRow?: DepartmentModel;

  constructor(private roleService: RoleService) {}

  ngOnInit(): void {
    this.loadData();
  }

  private loadData() {
    this.roleService.list().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }
}
