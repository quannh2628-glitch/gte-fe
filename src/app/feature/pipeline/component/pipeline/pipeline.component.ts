import { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { DealCardModel } from '@model/pipeline/deal-card.model';
import { DealColumnModel } from '@model/pipeline/deal-column.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { PipelineService } from '@service/pipeline.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { PipelineColumnConfig } from '../../config/pipeline.config';
import { SourceType } from '../../config/source.type';
import { PipelineDataService } from '../../service/pipeline-data.service';

@Component({
  selector: 'app-pipeline',
  templateUrl: './pipeline.component.html',
  styleUrl: './pipeline.component.scss',
  providers: [PipelineDataService],
})
export class PipelineComponent implements OnInit {
  pipelineColumns = [...PipelineColumnConfig];
  connectedDropListIds: string[] = this.pipelineColumns.map((item) => item.key);
  showForm = false;
  selectedItem?: DealCardModel;
  searchText: string = '';
  staffUnderList: OptionModel[] = [];
  selectedStaff: string = '';
  selectedYear: number = new Date().getFullYear();
  selectedMonth: number = new Date().getMonth() + 1;
  monthOptions: OptionModel[] = DatetimeHelper.FULL_MONTH_IN_YEAR.map((item, index) => {
    return {
      label: item,
      value: index + 1,
    };
  });
  yearOptions: OptionModel[] = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((item, index) => {
    return {
      label: `${this.selectedYear + item}`,
      value: this.selectedYear + item,
    };
  });
  sizeEnum = SizeEnum;
  totalWeighted = 0;
  percentage = 0;
  buttonType = ButtonType;
  permissionEnum = PermissionEnum;
  canEdit = false;

  constructor(
    private pipelineService: PipelineService,
    private toastService: ToastService,
    private activatedRoute: ActivatedRoute,
    private pipelineDataService: PipelineDataService,
    private dialogService: ConfirmDialogService,
  ) {
    this.canEdit = CommonHelper.hasPermission([PermissionEnum.CRM_PIPE_EDT]);
    const dropdownData = this.activatedRoute.snapshot.data['dropdownItems'];
    this.pipelineDataService.setDealOwners(dropdownData);
    this.pipelineDataService.setCurrencies(dropdownData);
    this.pipelineDataService.setPriorities(dropdownData);
    this.pipelineDataService.setDealStages(dropdownData);
  }

  onAddDeal() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  ngOnInit(): void {
    this.initData();
  }

  private initData() {
    this.getData();
    this.pipelineService.getStaffUnderList().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.staffUnderList = res.data.map((item: any) => {
          return {
            label: item.staffName,
            value: item.id,
          };
        });
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onDrop(event: CdkDragDrop<DealCardModel[], any>) {
    if (event.previousContainer === event.container) {
      return;
    }
    const preColumn = this.pipelineColumns.find((item) => item.key === event.previousContainer.id);
    const item = preColumn?.data[event.previousIndex];
    if (item?.sourceType === SourceType.FromLead) {
      this.dialogService.confirmSync()?.subscribe((confirm: boolean | null) => {
        if (confirm === true) {
          this.onDropCard(event, true);
          return;
        }
        if (confirm === false) {
          this.onDropCard(event, false);
          return;
        }
      });
      return;
    }
    this.onDropCard(event, false);
  }

  onDropCard(event: CdkDragDrop<DealCardModel[], any>, isSyncLeadStage: boolean) {
    const preColumn = this.pipelineColumns.find((item) => item.key === event.previousContainer.id);
    const currColumn = this.pipelineColumns.find((item) => item.key === event.container.id);
    if (!preColumn || !currColumn) {
      return;
    }
    const item = preColumn.data[event.previousIndex];

    this.pipelineService.updateDealStage(item.id, currColumn.order, isSyncLeadStage).subscribe((res: ApiResponseModel) => {});
    this.transferArrayItem(event.previousContainer, event.container, event.previousIndex, event.currentIndex);
    this.pipelineColumns.forEach((item: DealColumnModel) => {
      const total = item.data.reduce((total, item) => total + item.amountUsd, 0);
      item.total = _.round(total, 5);
      item.weighted = _.round(total * item.percent, 5);
    });
  }

  moveItemInArray(container: any, prev: number, curr: number) {
    const column = this.pipelineColumns.find((item) => item.key === container.id);
    if (!column) {
      return;
    }
    const item = column.data[prev];
    column.data.splice(prev, 1);
    column.data.splice(curr, 0, item);
  }

  transferArrayItem(previousContainer: any, currentContainer: any, prev: number, curr: number) {
    const preColumn = this.pipelineColumns.find((item) => item.key === previousContainer.id);
    const currColumn = this.pipelineColumns.find((item) => item.key === currentContainer.id);
    if (!preColumn || !currColumn) {
      return;
    }
    const item = preColumn.data[prev];
    preColumn.data.splice(prev, 1);
    currColumn.data.splice(curr, 0, item);
  }

  onEditDeal(deal: DealCardModel) {
    if (this.canEdit) {
      this.selectedItem = deal;
      this.showForm = true;
    }
  }

  getData() {
    this.pipelineService
      .getDealList(this.selectedStaff || '', this.selectedMonth, this.selectedYear, this.searchText)
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const data = res.data;
          Object.keys(data).forEach((field: string) => {
            this.pipelineColumns.forEach((item: DealColumnModel) => {
              if (item.field === field) {
                item.data = (data[field] || []).map((item: any) => {
                  return {
                    ...item,
                    amountUsd: Number(item.amountUsd),
                  };
                });
              }
            });
          });
          this.pipelineColumns.forEach((item: DealColumnModel) => {
            const total = item.data.reduce((total, item) => total + item.amountUsd, 0);
            item.total = _.round(total, 5);
            item.weighted = _.round(total * item.percent, 5);
          });
          return;
        }
        this.toastService.responseError(res);
      });
    this.pipelineService
      .getDealRevenue(this.selectedStaff || '', this.selectedMonth, this.selectedYear, this.searchText)
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const data = res.data;
          this.totalWeighted = data.totalWeighted;
          this.percentage = data.percentage;
          return;
        }
        this.toastService.responseError(res);
      });
  }

  onSearch(keyword: string) {
    this.searchText = keyword;
    this.getData();
  }

  onChangeDropdownValue() {
    this.getData();
  }
}
