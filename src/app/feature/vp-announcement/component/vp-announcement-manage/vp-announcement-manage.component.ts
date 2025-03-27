import { Component, Input, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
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
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: VpAnnouncementModel;
  showVendorNotifyForm = false;
  buttonType = ButtonType;
  constructor(private vpAnnouncementService: VPAnnouncementService) {}

  onAddVendorNotify() {
    this.selectedRow = undefined;
    this.showVendorNotifyForm = true;
  }

  ngOnInit() {
    this.getVendorNotifyList();
  }

  getVendorNotifyList(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.vpAnnouncementService.list(pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as VpAnnouncementModel[];
        this.totalRecords = res.total!;
      }
    });
  }

  onEdit() {
    this.showVendorNotifyForm = true;
  }

  get permissionEnum() {
    return PermissionEnum;
  }

  protected readonly sizeEnum = SizeEnum;
}
