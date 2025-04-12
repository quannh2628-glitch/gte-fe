import { Component } from '@angular/core';
import { ParamModel } from '@model/base/filter.model';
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
  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  columns = [...VPAnnouncementTableColumns];
  selectedRow?: VpAnnouncementTableModel;
  showVendorNotifyForm = false;

  constructor(
    private vpAnnouncementService: VPAnnouncementService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(vpAnnouncementService, toastService, confirmService);
  }

  getByPage$(param: ParamModel): Observable<any> {
    return this.vpAnnouncementService.getPage(param);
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
