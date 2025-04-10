import { Component, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ParamModel } from '@model/base/filter.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { VpAnnouncementTableModel } from '@model/vp-announcement/vp-announcement.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { VPAnnouncementService } from '@service/vp-announcement.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { VPAnnouncementTableColumns } from '../../config/vp-announcement.config';

@Component({
  selector: 'app-vp-announcement-manage',
  templateUrl: './vp-announcement-manage.component.html',
  styleUrl: './vp-announcement-manage.component.scss',
})
export class VpAnnouncementManageComponent extends ITableLayoutComponent<VpAnnouncementTableModel> {
  columns = [...VPAnnouncementTableColumns];
  selectedRow?: VpAnnouncementTableModel;
  showVendorNotifyForm = false;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;
  permissionEnum = PermissionEnum;
  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  constructor(
    private vpAnnouncementService: VPAnnouncementService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(vpAnnouncementService, toastService, confirmService);
  }

  getByPage$(param: ParamModel): Observable<any> {
    return this.vpAnnouncementService.getPage(param.pageNumber, param.pageSize);
  }

  toTableModel(item: any): VpAnnouncementTableModel {
    return item as VpAnnouncementTableModel;
  }

  identify(): any {
    return this.selectedRow?.id;
  }

  onAddVendorNotify() {
    this.selectedRow = undefined;
    this.showVendorNotifyForm = true;
  }

  onEdit() {
    this.showVendorNotifyForm = true;
  }
}
