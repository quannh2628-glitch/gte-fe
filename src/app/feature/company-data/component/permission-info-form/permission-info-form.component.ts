import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { PermissionService } from '@service/permission.service';
import { PermissionLayerModel } from '@model/permission/permission-layer.model';
import { RoleModel } from '@model/company-data/role.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-permission-info-form',
  templateUrl: './permission-info-form.component.html',
  styleUrl: './permission-info-form.component.scss'
})
export class PermissionInfoFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item?: RoleModel;
  @Output() visibleChange = new EventEmitter();
  permissionList: PermissionLayerModel[] = [];
  selectedPermissions: Set<string> = new Set();

  constructor(
    private permissionService: PermissionService,
    private toastService: ToastService
  ) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      this.getPermissions();
    }
  }

  ngOnInit(): void {
    this.getPermissions();
  }

  getPermissions() {
    this.permissionService.getPermissionLayers().subscribe((response: ApiResponseModel) => {
      if (response.succeeded) {
        this.permissionList = response.data;
        if (this.item?.id) {
          this.getSelectedPermissions(this.item.id);
        }
        return;
      }
      this.toastService.error(response.message);
    });
  }

  getSelectedPermissions(roleId: number) {
    this.permissionService.getPermissionRoles(roleId).subscribe((response: ApiResponseModel) => {
      if (response.succeeded) {
        this.selectedPermissions = new Set(response.data.map((p: RoleModel) => p.code));
        this.permissionList.forEach(group => {
          group.permissions.forEach(permission => {
            permission.checked = this.selectedPermissions.has(permission.code);
          });
        });
      }else{
        this.toastService.error(response.message);
      }
    });
  }

  onSave() {
    if (!this.item?.id) return;
    const selectedPermissionIds = this.permissionList
      .flatMap(group => group.permissions)
      .filter(permission => permission.checked)
      .map(permission => permission.id);

    const payload = {
      permissionIds: selectedPermissionIds
    };
    if (selectedPermissionIds.length === 0) return;
    this.permissionService.updateRole(this.item?.id, payload).subscribe(
      (response: ApiResponseModel) => {
        if (response.succeeded) {
          this.visibleChange.emit(false);
          this.toastService.success('Updated successfully');
          return;
        }
        this.toastService.error(response.message);
      },
    );
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
