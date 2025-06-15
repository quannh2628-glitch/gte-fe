import { Component } from '@angular/core';
import { PermissionEnum } from '@enum/permission.enum';
import { CommonHelper } from '../../../../shared/helper/common.helper';

@Component({
  selector: 'app-company-data',
  templateUrl: './company-data.component.html',
  styleUrl: './company-data.component.scss',
})
export class CompanyDataComponent {
  selectedTab = 0;
  permissionEnum = PermissionEnum;

  hasPermission(per: string): boolean {
    return CommonHelper.hasPermission([per]);
  }
}
