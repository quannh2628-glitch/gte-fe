import { Component, Input, OnInit } from '@angular/core';
import { FormType } from '@enum/layout.type';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CurrencyModel } from '@model/currency/currency.model';
import { VPAnnouncementService } from '@service/vp-announcement.service';
import { VPAnnouncementTableColumns } from '../../config/vp-announcement.config';
import { VpAnnouncementModule } from '../../vp-announcement.module';
import { VpAnnouncementModel } from '@model/vp-announcement/vp-announcement.model';

@Component({
  selector: 'app-vp-announcement-manage',
  templateUrl: './vp-announcement-manage.component.html',
  styleUrl: './vp-announcement-manage.component.scss',
})
export class VpAnnouncementManageComponent implements OnInit {
  columns = [...VPAnnouncementTableColumns];
  data: VpAnnouncementModel[] = [];
  selectedRow?: VpAnnouncementModel;
  showVendorNotifyForm = false;

  constructor(private vpAnnouncementService: VPAnnouncementService) {}

  onAddVendorNotify() {
    this.selectedRow = undefined;
    this.showVendorNotifyForm = true;
  }

  ngOnInit() {
    this.getVendorNotifyList();
  }

  getVendorNotifyList() {
    this.vpAnnouncementService.list().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }

  onEdit() {
    this.showVendorNotifyForm = true;
  }

  onSelectRow(row: VpAnnouncementModel) {
    this.selectedRow = row;
  }

  get permissionEnum() {
     return PermissionEnum;
  }
}
