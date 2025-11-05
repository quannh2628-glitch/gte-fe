import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { DropdownFilterModel } from '@model/base/filter.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { LeadTrackingItemModel } from '@model/lead-tracking/lead-tracking-response.model';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { StaffService } from '@service/staff.service';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { LeadTrackingTableColumns } from '../../config/lead-tracking.config';
import { ShortNameType } from '../../config/short-name.type';
import { LeadTrackingDataService } from '../../service/lead-tracking-data.service';
import { TableFilterDataService } from '../../service/table-filter-data.service';

@Component({
  selector: 'app-lead-tracking',
  templateUrl: './lead-tracking-manage.component.html',
  styleUrl: './lead-tracking-manage.component.scss',
  providers: [LeadTrackingDataService, TableFilterDataService],
})
export class LeadTrackingComponent implements OnInit, AfterViewInit {
  columns: TableColumModel[] = LeadTrackingTableColumns;
  data: LeadTrackingItemModel[] = [];
  selectedRow?: LeadTrackingItemModel;
  first = 0;
  searchText = '';
  showLeadTrackingForm = false;
  showShortNameForm = false;
  pageSize = 10;
  pageNumber = 1;
  totalRecords = 0;
  buttonType = ButtonType;
  suggestedShortName: string = '';
  permissionEnum = PermissionEnum;
  shortNameType!: ShortNameType;

  @ViewChild('leadName', { static: true }) leadName!: ElementRef;

  constructor(
    public leadTrackingDataService: LeadTrackingDataService,
    public tableFilterDataService: TableFilterDataService,
    private leadTrackingService: LeadTrackingService,
    private staffService: StaffService,
    private router: Router,
    private toastService: ToastService,
  ) {}

  ngAfterViewInit(): void {
    this.columns.forEach((column: TableColumModel) => {
      if (column.field === 'companyName') {
        column.template = this.leadName;
      }
    });
  }

  ngOnInit(): void {
    this.loadDropdownData();
    this.loadFilterTableDropdown();
  }

  loadFilterTableDropdown() {
    this.leadTrackingService.getFilterTableDropdown().subscribe((response: ApiResponseModel) => {
      if (response.succeeded) {
        const dropdownData = response.data;
        this.tableFilterDataService.setCompanySizes(dropdownData);
        this.tableFilterDataService.setEntities(dropdownData);
        this.tableFilterDataService.setLeadCategories(dropdownData);
        this.tableFilterDataService.setLeadStages(dropdownData);
        this.tableFilterDataService.setLeadScores(dropdownData);
        this.tableFilterDataService.setIndustries(dropdownData);
        this.tableFilterDataService.setCountries(dropdownData);
        this.tableFilterDataService.setLeadSources(dropdownData);
        this.addColumnFilterData();
      }
    });
  }

  loadDropdownData() {
    this.leadTrackingService.getDropdownItems().subscribe((response) => {
      if (response.succeeded) {
        const dropdownData = response.data;
        this.leadTrackingDataService.setCompanySizes(dropdownData);
        this.leadTrackingDataService.setEntities(dropdownData);
        this.leadTrackingDataService.setLeadCategories(dropdownData);
        this.leadTrackingDataService.setLeadSourceTypes(dropdownData);
        this.leadTrackingDataService.setLeadStages(dropdownData);
        this.leadTrackingDataService.setLeadScores(dropdownData);
        this.leadTrackingDataService.setIndustries(dropdownData);
        this.leadTrackingDataService.setCountries(dropdownData);
        this.leadTrackingDataService.setLeadSourcesMKT(dropdownData);
        this.leadTrackingDataService.setLeadSourcesSale(dropdownData);
        this.leadTrackingDataService.setCurrencies(dropdownData);
        // this.addColumnFilterData();
      }
    });

    this.staffService.getSaleAM().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.leadTrackingDataService.setSaleAMs(res.data);
        this.columns[9].filterData = this.toDropdownFilterItemModel(this.leadTrackingDataService.saleAMs);
      }
    });
    this.staffService.getSales().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.leadTrackingDataService.setSales(res.data);
      }
    });
  }

  onFilter($event: any) {
    this.first = 0;
    this.loadData();
  }

  loadData(event?: PTableLoadModel) {
    const body = this._getBody(event);
    this.leadTrackingService.getList(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as LeadTrackingItemModel[];
        this.totalRecords = res.total!;
      }
    });
  }

  private getCheckedItems(list: DropdownFilterModel[]) {
    if (!list) {
      return [];
    }
    return list.filter((item: any) => item.checked).map((item: any) => item.value);
  }

  private toDropdownFilterItemModel(data: any[]) {
    if (!data || data.length === 0) {
      return [];
    }
    return data.map((item) => ({
      checked: false,
      label: item.label,
      value: item.value,
    }));
  }

  private addColumnFilterData() {
    this.columns.forEach((column: TableColumModel) => {
      switch (column.field) {
        case 'companySize':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.companySizes);
          break;
        case 'entity':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.entities);
          break;
        case 'leadCategory':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.leadCategories);
          break;
        case 'leadSourceType':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.leadSources);
          break;
        case 'leadStage':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.leadStages);
          break;
        case 'leadScore':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.leadScores);
          break;
        case 'industry':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.industries);
          break;
        case 'country':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.countries);
          break;
        case 'leadSource':
          column.filterData = this.toDropdownFilterItemModel(this.tableFilterDataService.leadSources);
          break;
      }
    });
  }

  clearSearch() {
    this.searchText = '';
    this.pageNumber = 1;
    this.loadData();
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showLeadTrackingForm = true;
  }

  onEdit() {
    this.showLeadTrackingForm = true;
  }

  onCreateQuote() {
    if (this.selectedRow) {
    }
  }

  onCreateTestProject() {
    if (!this.selectedRow) {
      return;
    }
    this.shortNameType = ShortNameType.Project;
    this.leadTrackingService.getShortNameTestProject(this.selectedRow.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        const dataShortName = res.data;
        if (dataShortName.isShortNameExisting) {
          this.navigateToCreateClient();
        } else {
          this.suggestedShortName = dataShortName.shortName;
          this.showShortNameForm = true;
        }
      } else {
        this.toastService.responseError(res);
      }
    });
  }

  onCreateClient() {
    if (!this.selectedRow) {
      return;
    }
    this.shortNameType = ShortNameType.Client;
    this.leadTrackingService.getShortNameCreateClient(this.selectedRow.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        const dataShortName = res.data;
        if (dataShortName.isShortNameExisting) {
          this.navigateToCreateClient();
        } else {
          this.suggestedShortName = dataShortName.shortName;
          this.showShortNameForm = true;
        }
      } else {
        this.toastService.responseError(res);
      }
    });
  }

  private navigateToCreateClient() {
    this.router.navigate([`/client/${this.selectedRow!.id}`]);
  }

  onExport() {
    const body = this._getBody();
    this.leadTrackingService.export(body).subscribe((blob: Blob) => {
      const date = DatetimeHelper.dateToDateStr(new Date(), DatetimeHelper.DATE_FILE_FORMAT, false);
      DownloadHelper.downloadFile(blob, `GO_ListLeadTracking_${date}.xlsx`);
    });
  }

  onSearch(searchText: string) {
    this.searchText = searchText;
    this.loadData();
  }

  private _getBody(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      this.first = event.first;
      pageNumber = Math.round(event.first / event.rows + 1);
    } else {
      pageNumber = Math.round(this.first / this.pageSize + 1);
    }

    const filter: any = {
      code: this.columns[1].filterData,
      companyName: this.columns[2].filterData,
      entities: this.getCheckedItems(this.columns[3].filterData),
      leadCategories: this.getCheckedItems(this.columns[4].filterData),
      leadSourceTypes: this.getCheckedItems(this.columns[5].filterData),
      leadStages: this.getCheckedItems(this.columns[6].filterData),
      leadScores: this.getCheckedItems(this.columns[7].filterData),
      handledBy: this.getCheckedItems(this.columns[8].filterData),
      industries: this.getCheckedItems(this.columns[9].filterData),
      contactPerson: this.columns[10].filterData,
      email: this.columns[11].filterData,
      countries: this.getCheckedItems(this.columns[12].filterData),
      clientId: this.columns[13].filterData,
    };

    const obDateFilter = this.columns[14].filterData;
    if (obDateFilter && obDateFilter?.length !== 0) {
      filter['onboardingDateFrom'] = DatetimeHelper.dateToDateStr(obDateFilter[0], DatetimeHelper.DATE_FORMAT, true);
      filter['onboardingDateTo'] = DatetimeHelper.dateToDateStr(obDateFilter[1], DatetimeHelper.DATE_FORMAT, true);
    }

    return {
      pageNumber,
      pageSize: this.pageSize,
      searchText: this.searchText,
      filter,
    };
  }

  getLeadScoreColor(row: LeadTrackingItemModel) {
    if (!row.leadScore) {
      return 'white';
    }
    if (row.leadScore == 'None') {
      return 'white';
    }
    const score = Number(row.leadScore);
    if (score < 3) {
      return 'white';
    }
    if (score === 3) {
      return 'orange';
    }
    return 'red';
  }
}
