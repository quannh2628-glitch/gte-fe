import { Component, OnInit } from '@angular/core';
import { LeadTrackingTableColumns } from '../../config/lead-tracking.config';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { finalize } from 'rxjs/operators';
import { TableColumModel } from '@model/base/table-colum.model';
import { Router } from '@angular/router';
import { LeadTrackingFilterModel, LeadTrackingRequestModel } from '@model/lead-tracking/lead-tracking-filter.model';

@Component({
  selector: 'app-lead-tracking',
  templateUrl: './lead-tracking.component.html',
  styleUrl: './lead-tracking.component.scss'
})
export class LeadTrackingComponent implements OnInit {
  columns: TableColumModel[] = LeadTrackingTableColumns;
  data: any[] = [];
  selectedRow?: any;
  loading = false;
  searchValue = '';

  pageSize = 10;
  pageNumber = 1;
  totalRecords = 0;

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
      .pipe(finalize(() => this.loading = false))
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
    this.router.navigate(['/crm/lead-tracking/add']);
  }

  onEdit() {
    if (this.selectedRow) {
      this.router.navigate(['/crm/lead-tracking/edit', this.selectedRow.id]);
    }
  }

  onCreateQuote() {
    if (this.selectedRow) {
      this.router.navigate(['/crm/lead-tracking/quote', this.selectedRow.id]);
    }
  }

  onCreateTestProject() {
    if (this.selectedRow) {
      this.router.navigate(['/crm/lead-tracking/test-project', this.selectedRow.id]);
    }
  }

  onCreateClient() {
    if (this.selectedRow) {
      this.router.navigate(['/crm/lead-tracking/create-client', this.selectedRow.id]);
    }
  }

  onExport() {
  }
}
