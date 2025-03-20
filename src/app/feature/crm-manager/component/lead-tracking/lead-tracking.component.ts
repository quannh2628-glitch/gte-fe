import { Component, OnInit } from '@angular/core';
import { LeadTrackingTableColumns } from '../../config/lead-tracking.config';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { finalize } from 'rxjs/operators';
import { TableColumModel } from '@model/base/table-colum.model';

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

  constructor(private leadTrackingService: LeadTrackingService) {}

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

  onFilter($event: any) {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.leadTrackingService.getList({})
      .pipe(finalize(() => this.loading = false))
      .subscribe(response => {
        if (response.succeeded) {
          this.data = response.data || [];
        }
      });
  }

  onSearch() {
    if (!this.searchValue.trim()) {
      this.loadData();
      return;
    }
    this.loading = true;
    this.leadTrackingService.getList({
      search: this.searchValue.trim()
    })
    .pipe(finalize(() => this.loading = false))
    .subscribe(response => {
      if (response.succeeded) {
        this.data = response.data || [];
      }
    });
  }

  clearSearch() {
    this.searchValue = '';
    this.loadData();
  }

  onAdd() {
  }

  onExport() {
  }

  onEdit() {

  }

  onCreateQuote() {

  }

  onCreateTestProject() {

  }

  onCreateClient() {

  }
}
