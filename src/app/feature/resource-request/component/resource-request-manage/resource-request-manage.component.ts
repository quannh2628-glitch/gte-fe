import { AfterContentInit, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { AppState } from '../../../../shared/state/app.state';
import {
  ActionAssign,
  ActionCancel,
  ActionClaim,
  ActionComplete,
  ActionDuplicate,
  ActionRules,
  ActionShowRate,
  ResourceRequestTableColumns,
  StatusCancelled,
  StatusDraft,
  StatusInProgress,
} from '../../config/resource-request.config';
import { ResourceRequestTableModel } from '../../model/resource-request.model';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { FilterDropdownService } from '../../resolver/filter-dropdown.service';
import { ResultDropdownService } from '../../resolver/result-dropdown.service';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-resource-request-manage',
  templateUrl: './resource-request-manage.component.html',
  styleUrl: './resource-request-manage.component.scss',
  providers: [FilterDropdownService, CreateDropdownService, ResultDropdownService],
})
export class ResourceRequestManageComponent implements AfterContentInit {
  columns: TableColumModel[] = ResourceRequestTableColumns;
  data: ResourceRequestTableModel[] = [];
  selectedItem?: ResourceRequestTableModel;
  pageSize = 10;
  first = 0;
  totalRecords = 0;
  user: UserModel;
  roles: string[] = [];
  hasTeamLeadPermission = false;
  buttonType = ButtonType;
  showForm = false;
  showCancelForm = false;
  showClaimForm = false;
  showAssignForm = false;
  showCompleteForm = false;
  canEditableRate = false;
  permissionEnum = PermissionEnum;

  constructor(
    private appState: AppState,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private service: ResourceRequestService,
    private activatedRoute: ActivatedRoute,
    private filterDropdownService: FilterDropdownService,
    private createDropdownService: CreateDropdownService,
    private resultDropdownService: ResultDropdownService,
  ) {
    const filterDropdown = this.activatedRoute.snapshot.data['filterDropdown'];
    this.filterDropdownService.setFilter(filterDropdown);
    const createDropdown = this.activatedRoute.snapshot.data['createDropdown'];
    this.createDropdownService.setFilter(createDropdown);
    const resultDropdown = this.activatedRoute.snapshot.data['resultDropdown'];
    this.resultDropdownService.setFilter(resultDropdown);
    this.user = this.appState.profile()!;
    this.roles = this.user.roles;
    this.hasTeamLeadPermission = this.user.hasTeamLeadPermission;
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field === 'status') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.statuses);
      }
      if (column.field === 'vm') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.vms);
      }
      if (column.field === 'requestor') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.requestors);
      }
      if (column.field === 'sourceLanguage') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.languages);
      }
      if (column.field === 'targetLanguage') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.languages);
      }
      if (column.field === 'service') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.services);
      }
      if (column.field === 'requestType') {
        column.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.requestTypes);
      }
    });
  }

  getByPage(event: any = null) {
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }

    const filter: any = {
      requestID: this.columns[0].filterData,
      statuses: CommonHelper.getCheckedItems(this.columns[1].filterData),
      vMs: CommonHelper.getCheckedItems(this.columns[2].filterData),
      requestors: CommonHelper.getCheckedItems(this.columns[3].filterData),
      sourceLanguages: CommonHelper.getCheckedItems(this.columns[4].filterData),
      targetLanguages: CommonHelper.getCheckedItems(this.columns[5].filterData),
      services: CommonHelper.getCheckedItems(this.columns[6].filterData),
      requestTypes: CommonHelper.getCheckedItems(this.columns[9].filterData),
    };

    const reqDateFilter = this.columns[7].filterData;
    if (reqDateFilter && reqDateFilter?.length !== 0) {
      filter['dateOfRequestFrom'] = DatetimeHelper.dateToDateStr(reqDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['dateOfRequestTo'] = DatetimeHelper.dateToDateStr(reqDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }

    const deadlineDateFilter = this.columns[8].filterData;
    if (deadlineDateFilter && deadlineDateFilter?.length !== 0) {
      filter['deadlineFrom'] = DatetimeHelper.dateToDateStr(deadlineDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['deadlineTo'] = DatetimeHelper.dateToDateStr(deadlineDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }

    const body: any = {
      pageNumber: pageIndex,
      pageSize: this.pageSize,
      filter,
    };

    this.service.getPage(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as ResourceRequestTableModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onFilter() {
    this.first = 0;
    this.getByPage();
  }

  onCreate() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit(row: any) {
    this.selectedItem = row;
    this.showForm = true;
  }

  onCancel(row: ResourceRequestTableModel) {
    this.selectedItem = row;
    this.showCancelForm = true;
  }

  onDuplicate(row: ResourceRequestTableModel) {
    this.confirmService.confirmProcess()?.subscribe((confirm: boolean) => {
      if (confirm) {
        this.service.duplicate(row.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Resource Request is duplicated!');
            this.getByPage();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  get canCreate() {
    return (
      this.roles.includes(RoleEnum.ADMIN) ||
      this.roles.includes(RoleEnum.BOM) ||
      this.roles.includes(RoleEnum.AM) ||
      this.roles.includes(RoleEnum.PM) ||
      this.roles.includes(RoleEnum.SALES) ||
      (this.roles.includes(RoleEnum.VM) && this.user.hasTeamLeadPermission)
    );
  }
  onClaim(row: ResourceRequestTableModel) {
    this.selectedItem = row;
    this.showClaimForm = true;
  }

  onAssign(row: ResourceRequestTableModel) {
    this.selectedItem = row;
    this.showAssignForm = true;
  }

  onComplete(row: ResourceRequestTableModel, editable: boolean) {
    this.selectedItem = row;
    this.showCompleteForm = true;
    this.canEditableRate = editable;
  }

  canView(row: ResourceRequestTableModel) {
    if (row.status === StatusCancelled || row.status === StatusDraft) {
      if (this.roles.includes(RoleEnum.VM) && this.hasTeamLeadPermission) {
        return this.isOwner(row);
      }
      if (this.roles.includes(RoleEnum.SALES) || this.roles.includes(RoleEnum.AM) || this.roles.includes(RoleEnum.PM)) {
        return this.isOwner(row);
      }
      if (this.roles.includes(RoleEnum.ADMIN) || this.roles.includes(RoleEnum.BOM)) {
        return true;
      }
      return false;
    }

    return true;
  }

  canCancel(row: ResourceRequestTableModel) {
    if (!ActionRules[ActionCancel].includes(row.status)) {
      return false;
    }
    if (this.roles.includes(RoleEnum.ADMIN) || this.roles.includes(RoleEnum.BOM)) {
      return true;
    }
    if (this.roles.includes(RoleEnum.SALES) || this.roles.includes(RoleEnum.AM) || this.roles.includes(RoleEnum.PM)) {
      return this.isOwner(row);
    }
    if (this.roles.includes(RoleEnum.VM) && this.hasTeamLeadPermission) {
      return this.isOwner(row);
    }
    return false;
  }

  canDuplicate(row: ResourceRequestTableModel) {
    if (!ActionRules[ActionDuplicate].includes(row.status)) {
      return false;
    }
    if (this.roles.includes(RoleEnum.ADMIN) || this.roles.includes(RoleEnum.BOM)) {
      return true;
    }
    if (this.roles.includes(RoleEnum.SALES) || this.roles.includes(RoleEnum.AM) || this.roles.includes(RoleEnum.PM)) {
      if (row.status === StatusDraft) {
        return this.isOwner(row);
      }
      return true;
    }
    if (this.roles.includes(RoleEnum.VM) && this.hasTeamLeadPermission) {
      return this.isOwner(row);
    }
    return false;
  }

  canClaim(row: ResourceRequestTableModel) {
    if (!ActionRules[ActionClaim].includes(row.status)) {
      return false;
    }

    if (this.roles.includes(RoleEnum.VM)) {
      if (this.hasTeamLeadPermission) {
        if (row.status === StatusInProgress) {
          return this.isOwner(row);
        }
        return true;
      }
      if (row.status === StatusInProgress) {
        return false;
      }
      return true;
    }
    return false;
  }

  canAssign(row: ResourceRequestTableModel) {
    if (!ActionRules[ActionAssign].includes(row.status)) {
      return false;
    }
    if (
      (this.roles.includes(RoleEnum.VM) && this.hasTeamLeadPermission) ||
      this.roles.includes(RoleEnum.ADMIN) ||
      this.roles.includes(RoleEnum.BOM)
    ) {
      return true;
    }
    return false;
  }

  canComplete(row: ResourceRequestTableModel) {
    if (!ActionRules[ActionComplete].includes(row.status)) {
      return false;
    }
    if (this.roles.includes(RoleEnum.ADMIN) || this.roles.includes(RoleEnum.BOM)) {
      return true;
    }
    if (this.roles.includes(RoleEnum.SALES) || this.roles.includes(RoleEnum.AM) || this.roles.includes(RoleEnum.PM)) {
      return this.isOwner(row);
    }
    if (this.roles.includes(RoleEnum.VM) && this.user.hasTeamLeadPermission) {
      return this.isOwner(row);
    }
    return false;
  }

  canShowRate(row: ResourceRequestTableModel) {
    if (!ActionRules[ActionShowRate].includes(row.status)) {
      return false;
    }
    if (this.roles.includes(RoleEnum.ADMIN) || this.roles.includes(RoleEnum.BOM)) {
      return true;
    }
    if (this.roles.includes(RoleEnum.VM) && this.user.hasTeamLeadPermission) {
      return true;
    }
    if (this.roles.includes(RoleEnum.VM) && !this.user.hasTeamLeadPermission) {
      return this.isOwner(row);
    }
    return false;
  }

  isOwner(row: ResourceRequestTableModel) {
    return this.user.id === row.requestorId;
  }
}
