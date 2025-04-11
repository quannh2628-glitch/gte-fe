import { Component, OnInit } from '@angular/core';
import { RoleModel } from '@model/company-data/role.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { RoleService } from '@service/role.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { PermissionType } from '../../config/enums/model.type';
import { RoleTableColumns } from '../../config/role.config';

@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrl: './role.component.scss',
})
export class RoleComponent extends ITableLayoutComponent<RoleModel> implements OnInit {
  deleteConfirmMessage = '';
  deleteSuccessMessage = '';
  columns = RoleTableColumns;
  itemType = PermissionType;
  showPermissionInfo = false;

  constructor(
    private roleService: RoleService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(roleService, toastService, confirmService);
  }

  ngOnInit(): void {}

  onShowPermissionInfo() {
    this.showPermissionInfo = true;
  }

  protected readonly ItemType = PermissionType;

  getByPage$(param: any): Observable<any> {
    return this.roleService.getPage(param.pageNumber, this.pageSize);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): RoleModel {
    return item as RoleModel;
  }
}
