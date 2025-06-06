import { AfterContentInit, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { StaffModel } from '@model/company-data/staff.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { RoleService } from '@service/role.service';
import { StaffService } from '@service/staff.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { PermissionType } from '../../config/enums/model.type';
import { StaffManagementTableColumns } from '../../config/staff-management.config';

@Component({
  selector: 'app-staff-management',
  templateUrl: './staff-management.component.html',
  styleUrl: './staff-management.component.scss',
})
export class StaffManagementComponent extends ITableLayoutComponent<StaffModel> implements OnInit, AfterContentInit {
  deleteConfirmMessage = 'Are you sure to delete this item?';
  deleteSuccessMessage = 'Item is deleted!';
  columns = [...StaffManagementTableColumns];
  selectedRow?: StaffModel;
  itemType = PermissionType;
  showPermissionInfo = false;
  @ViewChild('status', { static: true }) statusRef!: TemplateRef<any>;

  getByPage$(param: any): Observable<any> {
    const body = {
      pageNumber: param.pageNumber,
      pageSize: this.pageSize,
      filter: {
        code: this.columns[1].filterData,
        engName: this.columns[2].filterData,
        userName: this.columns[3].filterData,
        roleIds: (this.columns[6].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        status: (this.columns[7].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
      },
    };
    return this.staffService.getPage(body);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any, index: number): StaffModel {
    return {
      ...item,
      index: this.first + index + 1,
    };
  }

  constructor(
    private staffService: StaffService,
    private roleService: RoleService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(staffService, toastService, confirmService);
  }

  ngOnInit(): void {
    this.getRoleList();
  }

  onFilter($event: any) {
    this.getByPage($event);
  }

  onShowPermissionInfo() {
    this.showPermissionInfo = true;
  }

  private getRoleList() {
    this.roleService.getAll().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.columns[6].filterData = res.data.map((role: any) => ({
          checked: false,
          label: role.name,
          value: role.id,
        }));
      }
    });
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field === 'status') {
        column.template = this.statusRef;
      }
    });
  }
}
