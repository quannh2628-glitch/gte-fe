import { AfterContentInit, Component, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TableColumModel } from '@model/base/table-colum.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { PMAvailabilityTableColumns } from '../../config/pm-availability.config';
import { PMAvailabilityTableModel } from '../../model/pm-availability.model';
import { FilterDropdownService } from '../../resolver/filter-dropdown.service';
import { PMAvailabilityService } from '../../service/pm-availability.service';

@Component({
  selector: 'app-pm-availability-manage',
  templateUrl: './pm-availability-manage.component.html',
  styleUrl: './pm-availability-manage.component.scss',
  providers: [FilterDropdownService],
})
export class PmAvailabilityManageComponent extends ITableLayoutComponent<PMAvailabilityTableModel> implements AfterContentInit {
  columns: TableColumModel[] = PMAvailabilityTableColumns;
  override deleteConfirmMessage = '';
  override deleteSuccessMessage = '';
  @ViewChild('status', { static: true }) statusTpl?: TemplateRef<any>;
  showAvailabilityForm = false;
  constructor(
    protected override service: PMAvailabilityService,
    protected override toastService: ToastService,
    protected override confirmService: ConfirmDialogService,
    private activatedRoute: ActivatedRoute,
    private filterDropdownService: FilterDropdownService,
  ) {
    super(service, toastService, confirmService);
    const filterDropdown = this.activatedRoute.snapshot.data['filterDropdown'];
    this.filterDropdownService.setFilterDropdown(filterDropdown);
  }

  identify() {
    throw new Error('Method not implemented.');
  }

  getByPage$(param: any): Observable<any> {
    const body = {
      ...param,
      staffPmIds: CommonHelper.getCheckedItems(this.columns[1].filterData),
      lastChangeStatuses: CommonHelper.getCheckedItems(this.columns[3].filterData),
    };
    return this.service.getPage(body);
  }

  toTableModel(item: any, index?: number): PMAvailabilityTableModel {
    return item as PMAvailabilityTableModel;
  }

  ngAfterContentInit(): void {
    this.columns.forEach((col) => {
      if (col.field === 'staffName') {
        col.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.staffs);
      }
      if (col.field === 'lastChangeStatusName') {
        col.template = this.statusTpl;
        col.filterData = CommonHelper.toDropdownFilterModel(this.filterDropdownService.lastChangeStatus);
      }
    });
  }

  onUpdatePMStatus() {
    this.showAvailabilityForm = true;
  }
}
