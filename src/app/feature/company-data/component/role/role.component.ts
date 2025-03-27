import { Component, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { RoleModel } from '@model/company-data/role.model';
import { RoleService } from '@service/role.service';
import { RoleTableColumns } from '../../config/role.config';
import { PermissionType } from '../../config/enums/model.type';

@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrl: './role.component.scss',
})
export class RoleComponent implements OnInit {
  data: RoleModel[] = [];
  columns = RoleTableColumns;
  selectedRow?: RoleModel;
  itemType = PermissionType;
  showPermissionInfo = false;
  buttonType = ButtonType;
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

  onShowPermissionInfo() {
    this.showPermissionInfo = true;
  }

  protected readonly ItemType = PermissionType;

  get permissionEnum() {
    return PermissionEnum;
  }
}
