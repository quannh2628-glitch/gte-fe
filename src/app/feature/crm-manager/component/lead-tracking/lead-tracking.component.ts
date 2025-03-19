import { Component, OnInit } from '@angular/core';
import { LeadTrackingTableColumns } from '../../config/lead-tracking.config';

@Component({
  selector: 'app-lead-tracking',
  templateUrl: './lead-tracking.component.html',
  styleUrl: './lead-tracking.component.scss'
})
export class LeadTrackingComponent implements OnInit {
  columns = LeadTrackingTableColumns;
  data: any[] = [];
  selectedRow?: any;
  loading = false;
  searchValue = '';

  constructor() {}

  ngOnInit(): void {
    this.loadData();
  }

  onFilter($event: any) {
    console.log(this.columns);
    this.loadData();
  }

  loadData() {
    // TODO: Implement API call
    this.data = [
      {
        no: 1,
        leadId: '30100',
        leadName: 'De Oost',
        compSize: '1-10',
        entity: 'VN',
        leadCategory: 'QL',
        leadSource: 'MKT',
        leadStage: 'New',
        leadScore: 3,
        handledBy: 'Pauline Ng'
      },
      {
        no: 2,
        leadId: '30099',
        leadName: 'GTE Gaming',
        compSize: '11-50',
        entity: 'SG',
        leadCategory: 'QL',
        leadSource: 'MKT',
        leadStage: 'Discussing',
        leadScore: 5,
        handledBy: 'Zak C.'
      }
    ];
  }

  onSearch() {
    if (!this.searchValue.trim()) {
      this.loadData();
      return;
    }
    // TODO: Implement search functionality with API
    const searchTerm = this.searchValue.toLowerCase();
    this.data = this.data.filter(item => 
      item.leadId.toLowerCase().includes(searchTerm) ||
      item.leadName.toLowerCase().includes(searchTerm) ||
      (item.contactPerson && item.contactPerson.toLowerCase().includes(searchTerm)) ||
      (item.email && item.email.toLowerCase().includes(searchTerm)) ||
      (item.phoneNumber && item.phoneNumber.toLowerCase().includes(searchTerm))
    );
  }

  clearSearch() {
    this.searchValue = '';
    this.loadData();
  }

  onAdd() {
    // TODO: Implement add functionality
  }

  onExport() {
    // TODO: Implement export functionality
  }
}
