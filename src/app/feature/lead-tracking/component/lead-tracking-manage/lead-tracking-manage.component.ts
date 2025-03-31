import { Component } from '@angular/core';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { TableColumModel } from '@model/base/table-colum.model';
import { Router } from '@angular/router';
import { LeadTrackingFilterModel, LeadTrackingRequestModel } from '@model/lead-tracking/lead-tracking-filter.model';
import { ButtonType } from '@enum/button.type';
import { LeadTrackingTableColumns } from '../../config/lead-tracking.config';

@Component({
  selector: 'app-lead-tracking',
  templateUrl: './lead-tracking-manage.component.html',
  styleUrl: './lead-tracking-manage.component.scss'
})
export class LeadTrackingComponent{
  columns: TableColumModel[] = LeadTrackingTableColumns;
  data: any[] = [];
  selectedRow?: any;
  loading = false;
  searchValue = '';
  showLeadTrackingForm = false;
  showForm = false;
  pageSize = 10;
  pageNumber = 1;
  totalRecords = 0;
  buttonType = ButtonType;
  filter: LeadTrackingFilterModel = {};

  constructor(
    private leadTrackingService: LeadTrackingService,
    private router: Router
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

          this.updateFilterData('companySize', dropdownData.companySizes);
          this.updateFilterData('entity', dropdownData.entities);
          this.updateFilterData('leadCategory', dropdownData.leadCategories);
          this.updateFilterData('leadSource', dropdownData.leadSources);
          this.updateFilterData('leadStage', dropdownData.leadStages);
          this.updateFilterData('leadScore', dropdownData.leadScores);
        }
      });
  }

  updateFilterData(field: string, data: any[]) {
    const column = this.columns.find(col => col.field === field);
    if (column) {
      column.filterData = data.map(item => ({
        checked: false,
        label: item.text,
        value: item.value
      }));
    }
  }

  onFilter(event: any) {
    const filterValue = event.filters;
    this.filter = {
      code: filterValue.code?.value || '',
      companyName: filterValue.companyName?.value || '',
      handledBy: filterValue.handledBy?.value || [],
      leadCategories: filterValue.leadCategory?.value || [],
      companySizes: filterValue.companySize?.value || [],
      entities: filterValue.entity?.value || [],
      leadStages: filterValue.leadStage?.value || [],
      leadScores: filterValue.leadScore?.value || [],
      leadSourceTypes: filterValue.leadSource?.value || [],
      industries: filterValue.industry?.value || [],
      countries: filterValue.country?.value || [],
      createdBy: filterValue.createdBy?.value || '',
      contactPerson: filterValue.contactPersons?.value || '',
      email: filterValue.emails?.value || '',
      clientId: filterValue.clientId?.value || ''
    };

    this.loadData();
  }

  loadData() {
    this.loading = true;

    const request: LeadTrackingRequestModel = {
      pageNumber: this.pageNumber,
      pageSize: this.pageSize,
      searchText: this.searchValue,
      filter: this.filter
    };

    this.leadTrackingService.getList(request)
      .subscribe(response => {
        if (response.succeeded) {
          this.data = response.data.items || [];
          this.totalRecords = response.data.totalItems;
        }
      });
  }

  onPageChange(event: any) {
    this.pageNumber = event.page + 1;
    this.pageSize = event.rows;
    this.loadData();
  }

  onSearch() {
    this.pageNumber = 1;
    this.loadData();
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
    }
  }

  onExport() {
    this.selectedRow = undefined;
    this.showForm = true;
  }
}
