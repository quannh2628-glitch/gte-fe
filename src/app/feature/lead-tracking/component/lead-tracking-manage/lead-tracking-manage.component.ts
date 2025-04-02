import { Component, OnInit } from '@angular/core';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { TableColumModel } from '@model/base/table-colum.model';
import { Router } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { LeadTrackingTableColumns } from '../../config/lead-tracking.config';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { StaffService } from '@service/staff.service';
import { LeadTrackingItemModel } from '@model/lead-tracking/lead-tracking-response.model';

@Component({
  selector: 'app-lead-tracking',
  templateUrl: './lead-tracking-manage.component.html',
  styleUrl: './lead-tracking-manage.component.scss'
})
export class LeadTrackingComponent implements OnInit {
  columns: TableColumModel[] = LeadTrackingTableColumns;
  data: LeadTrackingItemModel[] = [];
  selectedRow?: LeadTrackingItemModel;
  first = 0;
  searchValue = '';
  showLeadTrackingForm = false;
  showForm = false;
  pageSize = 10;
  pageNumber = 1;
  totalRecords = 0;
  buttonType = ButtonType;

  constructor(
    private leadTrackingService: LeadTrackingService,
    private staffService: StaffService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadDropdownData();
    this.loadData();
  }

  loadDropdownData() {
    this.leadTrackingService.getDropdownItems()
      .subscribe(response => {
        if (response.succeeded) {
          const dropdownData = response.data;

          this.columns[3].filterData = dropdownData.companySizes.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[4].filterData = dropdownData.entities.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[5].filterData = dropdownData.leadCategories.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[6].filterData = dropdownData.leadSourceTypes.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[7].filterData = dropdownData.leadStages.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[8].filterData = dropdownData.leadScores.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[10].filterData = dropdownData.industries.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
          this.columns[13].filterData = dropdownData.countries.map((item: any) => ({
            checked: false,
            label: item.text,
            value: item.value,
          }));
        }
      });

    this.staffService.getSaleAM().subscribe({
      next: (res: any) => {
        if (res.succeeded) {
          this.columns[9].filterData = (res.data || []).map((item: any) => ({
            checked: false,
            label: item.name,
            value: item.name
          }));
        }
      }
    });
  }

  onFilter($event: any) {
    this.loadData();
  }

  loadData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }

    const body = {
      pageNumber,
      pageSize: this.pageSize,
      filter: {
        code: this.columns[1].filterData,
        companyName: this.columns[2].filterData,
        companySizes: (this.columns[3].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        entities: (this.columns[4].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        leadCategories: (this.columns[5].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        leadSourceTypes: (this.columns[6].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        leadStages: (this.columns[7].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        leadScores: (this.columns[8].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        handledBy: (this.columns[9].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        industries: (this.columns[10].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        contactPerson: this.columns[11].filterData,
        email: this.columns[12].filterData,
        countries: (this.columns[13].filterData || []).filter((item: any) => item.checked).map((item: any) => item.value),
        clientId: this.columns[16].filterData,
      },
    };
    this.leadTrackingService.getList(body).subscribe((res: ApiResponseModel) => {
      this.data = res.data as LeadTrackingItemModel[];
      this.totalRecords = res.total!;
    });
  }

  clearSearch() {
    this.searchValue = '';
    this.pageNumber = 1;
    this.loadData();
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showLeadTrackingForm = true;
  }

  onEdit() {
    if (this.selectedRow) {
      this.showLeadTrackingForm = true;
    }
  }

  onCreateQuote() {
    if (this.selectedRow) {
    }
  }

  onCreateTestProject() {
    if (this.selectedRow) {
    }
  }

  onCreateClient() {
    if (this.selectedRow) {
      this.leadTrackingService.createClient(this.selectedRow.id).subscribe((res: ApiResponseModel) => {
        console.log(res);
        if(res.succeeded) {

          const shortName = res.data.isShortNameExisting ? this.randomUppercaseLetters() : res.data.shortName;
          this.leadTrackingService.updateShortName(this.selectedRow!.id, shortName).subscribe((res: ApiResponseModel) => {
            console.log(res);
            if(res.succeeded) {
              this.router.navigate([`/client/${this.selectedRow!.id}`]);
            } else {
            }
          });
        }
      });
    }
  }

  randomUppercaseLetters(length: number = 3): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * letters.length);
      result += letters[randomIndex];
    }
    return result;
  }

  onExport() {
  }
}
