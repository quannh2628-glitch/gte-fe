import { Component, Input, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ParamModel } from '@model/base/filter.model';
import { EmailContactModel } from '@model/lead-tracking/email-contact.model';
import { LeadTrackingItemModel } from '@model/lead-tracking/lead-tracking-response.model';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { ToastService } from '@service/toast.service';
import { EmailContactTableColumn } from '../../config/email-contact.config';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
})
export class ContactListComponent implements OnInit {
  @Input() lead!: LeadTrackingItemModel;
  data: EmailContactModel[] = [];
  columns = EmailContactTableColumn;
  pageSize = 10;
  first = 0;
  totalRecords = 0;
  buttonType = ButtonType;

  constructor(
    private leadTrackingService: LeadTrackingService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.getByPage();
  }

  getByPage(event: any = null) {
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }
    const params: ParamModel = {
      pageNumber: pageIndex,
      pageSize: this.pageSize,
      searchText: '',
    };
    this.leadTrackingService.getEmailContact(this.lead.id, params).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as EmailContactModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onManualSync() {
    this.leadTrackingService.syncManualContact(this.lead.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Manual Sync is succeed!');
        this.getByPage();
      }
    });
  }
}
