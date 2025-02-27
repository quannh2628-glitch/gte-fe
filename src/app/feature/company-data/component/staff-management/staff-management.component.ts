import { Component, OnInit } from '@angular/core';
import { ApiResponseModel } from '@model/base/api-response.model';
import { StaffModel } from '@model/company-data/staff.model';
import { StaffService } from '@service/staff.service';
import { StaffManagementTableColumns } from '../../config/staff-management.config';

@Component({
  selector: 'app-staff-management',
  templateUrl: './staff-management.component.html',
  styleUrl: './staff-management.component.scss',
})
export class StaffManagementComponent implements OnInit {
  columns = [...StaffManagementTableColumns];
  data: StaffModel[] = [];

  constructor(private staffService: StaffService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.staffService.getList().subscribe((res: ApiResponseModel) => {
      this.data = res.data;
    });
  }
}
