import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.size';
import { ApiResponseModel } from '@model/base/api-response.model';
import { RoleModel } from '@model/company-data/role.model';
import { StaffModel } from '@model/company-data/staff.model';
import { PermissionLayerModel } from '@model/permission/permission-layer.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { PermissionService } from '@service/permission.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { PermissionType } from '../../config/enums/model.type';

@Component({
  selector: 'app-permission-info-form',
  templateUrl: './permission-info-form.component.html',
  styleUrl: './permission-info-form.component.scss',
})
export class PermissionInfoFormComponent implements OnInit {
  @Input() visible = false;
  @Input() itemType?: PermissionType;
  @Input() item?: RoleModel | StaffModel;
  @Output() visibleChange = new EventEmitter();
  permissionList: PermissionLayerModel[] = [];
  selectedPermissions: Set<string> = new Set();
  dialogSize = DialogSize;
  detail: number[] = [];

  constructor(
    private permissionService: PermissionService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {}

  ngOnInit(): void {
    this.getPermissions();
  }

  get itemId(): number | string | undefined {
    return this.item?.id;
  }

  getPermissions() {
    this.permissionService.getPermissionLayers().subscribe((response: ApiResponseModel) => {
      if (response.succeeded) {
        this.permissionList = response.data;
        if (this.itemId !== undefined) {
          this.itemType === PermissionType.Role
            ? this.getSelectedPermissions(this.itemId, true)
            : this.getSelectedPermissions(this.itemId, false);
        }
      } else {
        this.toastService.responseError(response);
      }
    });
  }

  getSelectedPermissions(id: number | string, isRole: boolean) {
    const serviceCall = isRole
      ? this.permissionService.getPermissionRoles(id as number)
      : this.permissionService.getPermissionStaffs(id as string);

    serviceCall.subscribe((response: ApiResponseModel) => {
      if (response.succeeded) {
        this.detail = response.data.map((item: any) => item.id);
        this.setSelectedPermissions(response.data);
      } else {
        this.toastService.responseError(response);
      }
    });
  }

  private setSelectedPermissions(data: { code: string }[]) {
    this.selectedPermissions = new Set(data.map((p) => p.code));
    this.permissionList.forEach((group) =>
      group.permissions.forEach((permission) => {
        permission.checked = this.selectedPermissions.has(permission.code);
      }),
    );
  }

  onSave() {
    if (!this.itemId || !this.itemType) return;

    const selectedPermissionIds = this.permissionList
      .flatMap((group) => group.permissions)
      .filter((permission) => permission.checked)
      .map((permission) => permission.id);

    if (selectedPermissionIds.length === 0) return;

    const payload = { permissionIds: selectedPermissionIds };
    const saveObservable =
      this.itemType === PermissionType.Role
        ? this.permissionService.updateRole(this.itemId as number, payload)
        : this.permissionService.updateStaff(this.itemId as string, payload);

    saveObservable.subscribe((response: ApiResponseModel) => {
      response.succeeded ? this.handleSuccess() : this.toastService.responseError(response);
    });
  }

  private handleSuccess() {
    this.visibleChange.emit(false);
    this.toastService.success('Permission is updated!');
  }

  onClose() {
    const selectedPermissionIds = this.permissionList
      .flatMap((group) => group.permissions)
      .filter((permission) => permission.checked)
      .map((permission) => permission.id);
    console.log(selectedPermissionIds, this.detail);
    if (_.isEqual(_.sortBy(this.detail), _.sortBy(selectedPermissionIds))) {
      this.visibleChange.emit(false);
      return;
    }
    this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.visibleChange.emit(false);
      }
    });
  }
}
