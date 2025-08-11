import { Injectable } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { CommonHelper } from '../../../shared/helper/common.helper';

@Injectable()
export class FilterDropdownService {
  staffs: OptionModel[] = [];
  lastChangeStatus: OptionModel[] = [];

  setStaffs(data: any) {
    this.staffs = CommonHelper.dropdownToOptionModels(data.staffs);
  }

  setLastChangeStatus(data: any) {
    this.lastChangeStatus = CommonHelper.dropdownToOptionModels(data.lastChangeStatus);
  }

  setFilterDropdown(data: any) {
    this.setStaffs(data);
    this.setLastChangeStatus(data);
  }
}
