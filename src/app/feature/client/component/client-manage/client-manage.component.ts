import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { DropdownFilterModel } from '@model/base/filter.model';
import { OptionModel } from '@model/base/option.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { UserModel } from '@model/base/user.model';
import { ClientModel, ClientTableModel, QuickClientModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { AppState } from '../../../../shared/state/app.state';
import { ClientTableColumns } from '../../config/client.config';
import { ClientDataService } from '../../service/client-data.service';

@Component({
  selector: 'app-client-manage',
  templateUrl: './client-manage.component.html',
  styleUrl: './client-manage.component.scss',
  providers: [ClientDataService],
})
export class ClientManageComponent implements OnInit {
  columns: any[] = [...ClientTableColumns];
  data: ClientTableModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: ClientTableModel;
  detail?: ClientModel;
  showClientForm = false;
  showClientGeneralForm: boolean = false;
  leadId?: string;
  buttonType = ButtonType;
  selectedQuickClient?: QuickClientModel | string;
  quickClientList: QuickClientModel[] = [];
  permissionEnum = PermissionEnum;
  user!: UserModel;
  selectedTab = 1;
  constructor(
    public clientDataService: ClientDataService,
    private clientService: ClientService,
    private activatedRoute: ActivatedRoute,
    private confirmService: ConfirmDialogService,
    private toastService: ToastService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    const dropdownData = this.activatedRoute.snapshot.data['dropdownItems'];
    this.clientDataService.setAccountSizes(dropdownData);
    this.clientDataService.setAccountStages(dropdownData);
    this.clientDataService.setCountries(dropdownData);
    this.clientDataService.setCurrencies(dropdownData);
    this.clientDataService.setEntities(dropdownData);
    this.clientDataService.setIndustries(dropdownData);
    this.clientDataService.setLeadSourceTypes(dropdownData);
    this.clientDataService.setStatus(dropdownData);
    this.clientDataService.setClientFacings(dropdownData);
    this.clientDataService.setSaleAMs(dropdownData);
    this.clientDataService.setSaleAMNAs(dropdownData);
    this.clientDataService.setPMs(dropdownData);
    this.addColumnFilterData();
  }

  ngOnInit(): void {
    this.leadId = this.activatedRoute.snapshot.paramMap.get('leadId') || '';
    this.activatedRoute.paramMap.subscribe((params) => {
      this.leadId = params.get('leadId') || '';
    });
    if (this.leadId) {
      this.showClientGeneralForm = true;
    }
    this.getData();
  }

  onDeleteClient() {
    this.confirmService.confirmDelete()?.subscribe((confirmed) => {
      if (confirmed) {
        this.clientService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Client is deleted!');
            this.getData();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  onFilter() {
    this.first = 0;
    this.getData();
  }
  getData(event?: PTableLoadModel) {
    const body = this.getBody(event);
    this.clientService.list(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as ClientTableModel[];
        this.totalRecords = res.total!;
      }
    });
  }

  onViewClientInfo(num: number) {
    this.leadId = undefined;
    this.clientService.getClientById(this.selectedRow!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail = res.data as ClientModel;
        this.selectedTab = num;
        this.showClientForm = true;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSearchClient(event: AutoCompleteCompleteEvent) {
    if (!event.query || event.query.length < 3) {
      return;
    }
    this.clientService.search(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.quickClientList = res.data as QuickClientModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onExport() {
    const body = this.getBody();
    this.clientService.export(body).subscribe((blob: Blob) => {
      const date = DatetimeHelper.dateToDateStr(new Date(), DatetimeHelper.DATE_FILE_FORMAT, false);
      DownloadHelper.downloadFile(blob, `GO_ListClient_${date}.xlsx`);
    });
  }

  onQuickSearchChange(event: any) {
    this.selectedQuickClient = event;
    if (typeof this.selectedQuickClient == 'string') {
      return;
    }
    this.getData();
  }

  onRefreshQuickSearch() {
    this.selectedQuickClient = undefined;
    this.getData();
  }

  private addColumnFilterData() {
    this.columns.forEach((column: TableColumModel) => {
      switch (column.field) {
        case 'entity':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.entities);
          break;
        case 'size':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.accountSizes);
          break;
        case 'status':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.status);
          break;
        case 'cF1':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.clientFacings);
          break;
        case 'cF2':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.clientFacings);
          break;
        case 'pMs':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.pms);
          break;
        case 'industry':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.industries);
          break;
        case 'source':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.leadSourceTypes);
          break;
        case 'location':
          column.filterData = this.toDropdownFilterItemModel(this.clientDataService.countries);
          break;
      }
    });
  }

  private toDropdownFilterItemModel(data: OptionModel[]) {
    if (data?.length === 0) {
      return [];
    }
    return data.map((item) => ({
      checked: false,
      label: item.label,
      value: item.value,
    }));
  }

  private getCheckedItems(list: DropdownFilterModel[]) {
    if (!list) {
      return [];
    }
    return list.filter((item: any) => item.checked).map((item: any) => item.value);
  }

  private getBody(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      this.first = event.first;
      pageNumber = Math.round(event.first / event.rows + 1);
    } else {
      pageNumber = Math.round(this.first / this.pageSize + 1);
    }
    let id = null;
    if (this.selectedQuickClient && typeof this.selectedQuickClient !== 'string') {
      id = (this.selectedQuickClient as QuickClientModel).id;
    }

    const filter: any = {
      clientName: this.columns[2].filterData,
      shortName: this.columns[3].filterData,
      entities: this.getCheckedItems(this.columns[4].filterData),
      clientSizes: this.getCheckedItems(this.columns[5].filterData),
      clientStatus: this.getCheckedItems(this.columns[7].filterData),
      cF1s: this.getCheckedItems(this.columns[8].filterData),
      cF2s: this.getCheckedItems(this.columns[9].filterData),
      pMs: this.getCheckedItems(this.columns[10].filterData),
      industries: this.getCheckedItems(this.columns[11].filterData),
      leadSourceTypes: this.getCheckedItems(this.columns[12].filterData),
      countries: this.getCheckedItems(this.columns[20].filterData),
    };

    const obDateFilter = this.columns[13].filterData;
    if (obDateFilter && obDateFilter?.length !== 0) {
      filter['onboardingDateFrom'] = DatetimeHelper.dateToDateStr(obDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['onboardingDateTo'] = DatetimeHelper.dateToDateStr(obDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }
    const lastAssignedDateFilter = this.columns[14].filterData;
    if (lastAssignedDateFilter && lastAssignedDateFilter?.length !== 0) {
      filter['lastAssignedDateFrom'] = DatetimeHelper.dateToDateStr(lastAssignedDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['lastAssignedDateTo'] = DatetimeHelper.dateToDateStr(lastAssignedDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }

    return {
      pageNumber,
      pageSize: this.pageSize,
      id,
      filter,
    };
  }

  get canViewClientInfo() {
    return (
      CommonHelper.hasPermission([PermissionEnum.CRM_CLI_VIEW]) &&
      CommonHelper.hasPermission([
        PermissionEnum.CRM_CLI_VIEW_GEN,
        PermissionEnum.CRM_CLI_VIEW_BP,
        PermissionEnum.CRM_CLI_VIEW_PP,
        PermissionEnum.CRM_CLI_VIEW_IP,
      ])
    );
  }
}
