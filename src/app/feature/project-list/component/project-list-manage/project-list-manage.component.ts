import { AfterContentInit, Component, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { AppState } from '../../../../shared/state/app.state';
import { ProjectTableColumns } from '../../config/project.config';
import { ProjectTableModel } from '../../model/project-table.model';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { TableFilterDropdownService } from '../../resolver/table-filter-dropdown.service';
import { ProjectService } from '../../service/project.service';
import { WorkflowDataService } from '../../service/workflow-data.service';

@Component({
  selector: 'app-project-list-manage',
  templateUrl: './project-list-manage.component.html',
  styleUrl: './project-list-manage.component.scss',
  providers: [CreateDropdownService, TableFilterDropdownService, WorkflowDataService],
})
export class ProjectListManageComponent implements AfterContentInit {
  columns = _.cloneDeep(ProjectTableColumns);
  data: ProjectTableModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedItem?: ProjectTableModel;
  buttonType = ButtonType;
  showForm = false;
  showHoToPMForm = false;
  showLockPreviousMonthForm = false;
  showViewForm = false;
  @ViewChild('note', { static: true }) noteTmpl?: TemplateRef<any>;
  user?: UserModel;
  allData = false;
  viewTab = 1;

  constructor(
    private activatedRoute: ActivatedRoute,
    private createDropdownService: CreateDropdownService,
    private tableFilterDropdownService: TableFilterDropdownService,
    private workflowDataService: WorkflowDataService,
    private projectService: ProjectService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    const createDropdown = this.activatedRoute.snapshot.data['createDropdown'];
    this.createDropdownService.setCreateDropdown(createDropdown);
    const tableFilterDropdown = this.activatedRoute.snapshot.data['tableFilterDropdown'];
    this.tableFilterDropdownService.setFilter(tableFilterDropdown);
  }
  ngAfterContentInit(): void {
    this.columns.forEach((col) => {
      if (col.field === 'clientName') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.clients);
      }
      if (col.field === 'status') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.statuses);
      }
      if (col.field === 'sale') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.sales);
      }
      if (col.field === 'am') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.aMs);
      }
      if (col.field === 'pm') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.pMs);
      }
      if (col.field === 'currency') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.currencies);
      }
      if (col.field === 'entity') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.entities);
      }
      if (col.field === 'commType') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.tableFilterDropdownService.commTypes);
      }
      if (col.field === 'notes') {
        col.template = this.noteTmpl;
      }
    });
  }

  onCreate() {
    this.showForm = true;
  }

  onFilter() {
    this.first = 0;
    this.getByPage();
  }
  getByPage(event: any = null) {
    console.trace('getByPage');
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }

    const filter: any = {
      code: this.columns[2].filterData,
      name: this.columns[3].filterData,
      clientIds: CommonHelper.getCheckedItems(this.columns[4].filterData),
      statuses: CommonHelper.getCheckedItems(this.columns[5].filterData),
      saleIds: CommonHelper.getCheckedItems(this.columns[6].filterData),
      amIds: CommonHelper.getCheckedItems(this.columns[7].filterData),
      pmIds: CommonHelper.getCheckedItems(this.columns[8].filterData),
      currencyIds: CommonHelper.getCheckedItems(this.columns[12].filterData),
      entityIds: CommonHelper.getCheckedItems(this.columns[25].filterData),
      commTypes: CommonHelper.getCheckedItems(this.columns[26].filterData),
    };

    const startDateFilter = this.columns[9].filterData;
    if (startDateFilter && startDateFilter?.length !== 0) {
      filter['startDateFrom'] = DatetimeHelper.dateToDateStr(startDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['startDateTo'] = DatetimeHelper.dateToDateStr(startDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }

    const endDateFilter = this.columns[10].filterData;
    if (endDateFilter && endDateFilter?.length !== 0) {
      filter['endDateFrom'] = DatetimeHelper.dateToDateStr(endDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['endDateTo'] = DatetimeHelper.dateToDateStr(endDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }
    const runningDateFilter = this.columns[11].filterData;
    if (runningDateFilter && runningDateFilter?.length !== 0) {
      filter['runningDateFrom'] = DatetimeHelper.dateToDateStr(runningDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['runningDateTo'] = DatetimeHelper.dateToDateStr(runningDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }

    const body: any = {
      pageNumber: pageIndex,
      pageSize: this.pageSize,
      filter,
      showAll: this.allData,
    };

    this.projectService.getPage(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = (res.data || []).map((item: any) => ({
          ...item,
          checked: false,
        })) as ProjectTableModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onComplete() {
    const selectedPrj = this.data.filter((item) => item.checked);
    if (selectedPrj.length === 0) {
      this.toastService.error('Please select at least one project');
      return;
    }
    this.confirmService
      .confirmProcess(`Are you sure to complete the ${selectedPrj.length} selected projects?`)
      .subscribe((confirm: boolean) => {
        if (confirm) {
          const body: any = {
            projectIds: selectedPrj.map((item) => item.id),
          };
          this.projectService.complete(body).subscribe((res: ApiResponseModel) => {
            if (res.succeeded) {
              this.toastService.success(`Project${selectedPrj.length === 1 ? ' is' : 's are'} completed!`);
              this.getByPage();
              return;
            }
            this.toastService.responseError(res);
          });
        }
      });
  }

  onHOtoPM(row: ProjectTableModel) {
    this.selectedItem = row;
    this.showHoToPMForm = true;
  }

  onLockPreviousMonth() {
    this.showLockPreviousMonthForm = true;
  }

  onLock(row: any) {
    this.confirmService.confirmProcess()?.subscribe((confirm: boolean) => {
      if (confirm) {
        this.projectService.lockProject(row.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success(`Project ${row.name} is locked!`);
            this.getByPage();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  onUnlock(row: any) {
    this.confirmService.confirmProcess()?.subscribe((confirm: boolean) => {
      if (confirm) {
        this.projectService.unlockProject(row.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success(`Project ${row.name} is unlocked!`);
            this.getByPage();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  get canLock() {
    return this.user?.roles.includes(RoleEnum.ADMIN) || this.user?.roles.includes(RoleEnum.ACC);
  }

  onToggleAllData() {
    this.getByPage();
  }

  onView(row: ProjectTableModel, tab: number) {
    this.selectedItem = row;
    this.workflowDataService.setProject(row);
    this.viewTab = tab;
    this.showViewForm = true;
  }
}
