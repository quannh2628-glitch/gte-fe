import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ParamModel } from '@model/base/filter.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { BusinessContactModel } from '@model/client/business-contact.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { BusinessContactTableColumns } from '../../../config/business-contact.config';

@Component({
  selector: 'app-business-contact-list',
  templateUrl: './business-contact-list.component.html',
  styleUrl: './business-contact-list.component.scss',
})
export class BusinessContactListComponent implements OnInit {
  @Input() visible = false;
  @Output() visibleChange: EventEmitter<boolean> = new EventEmitter();
  @Input() item?: any;
  actionList: ActionButtonModel[] = [{ ...ActBtnCancel, command: () => this.onClose() }];
  columns: TableColumModel[] = [...BusinessContactTableColumns];
  data: BusinessContactModel[] = [];
  pageSize = 10;
  first = this.pageSize;
  totalRecords = 0;
  dialogSize = DialogSize;
  constructor(
    private clientService: ClientService,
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
    };
    this.clientService.getEmailContact(this.item.id, params).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as BusinessContactModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }
}
