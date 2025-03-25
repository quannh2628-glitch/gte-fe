import { Component, OnInit } from '@angular/core';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { StaffModel } from '@model/company-data/staff.model';
import { RoleService } from '@service/role.service';
import { StaffService } from '@service/staff.service';
import { StaffManagementTableColumns } from '../../config/staff-management.config';
import { PermissionType } from '../../config/enums/model.type';
import { RoleModel } from '@model/company-data/role.model';
import { RoleTableColumns } from '../../config/role.config';

@Component({
  selector: 'app-staff-management',
  templateUrl: './staff-management.component.html',
  styleUrl: './staff-management.component.scss',
})
export class StaffManagementComponent implements OnInit {
  columns = [...StaffManagementTableColumns];
  data: StaffModel[] = [];
  selectedRow?: StaffModel;
  itemType = PermissionType;
  showPermissionInfo = false;

  constructor(
    private staffService: StaffService,
    private roleService: RoleService,
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.getRoleList();
  }

  loadData() {
    const body = {
      filter: {
        code: this.columns[1].filterData,
        engName: this.columns[2].filterData,
        account: this.columns[3].filterData,
        roleIds: (this.columns[6].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        status: (this.columns[7].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
      },
    };
    this.staffService.getList(body).subscribe((res: ApiResponseModel) => {
      this.data = res.data;
    });
  }

  onFilter($event: any) {
    console.log(this.columns);
    this.loadData();
  }

  onShowPermissionInfo() {
    this.showPermissionInfo = true;
  }

  private getRoleList() {
    this.roleService.all().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.columns[6].filterData = res.data.map((role: any) => ({
          checked: false,
          label: role.name,
          value: role.id,
        }));
      }
    });
  }

  get permissionEnum() {
    return PermissionEnum;
  }
}
