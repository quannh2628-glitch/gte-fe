import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { ClientTableModel, QuickClientModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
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
  showClientGeneralForm: boolean = false;
  showBusinessForm: boolean = false;
  showProductionForm: boolean = false;
  showInvoicingForm: boolean = false;
  leadId?: string;
  generalFormType: FormType = FormType.Update;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;
  selectedQuickClient?: QuickClientModel | string;
  permissionEnum = PermissionEnum;
  quickClientList: QuickClientModel[] = [];

  constructor(
    public clientDataService: ClientDataService,
    private clientService: ClientService,
    private activatedRoute: ActivatedRoute,
    private confirmService: ConfirmDialogService,
    private toastService: ToastService,
  ) {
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
  }

  ngOnInit(): void {
    this.leadId = this.activatedRoute.snapshot.paramMap.get('leadId') || '';
    this.activatedRoute.paramMap.subscribe((params) => {
      this.leadId = params.get('leadId') || '';
    });
    if (this.leadId) {
      this.showClientGeneralForm = true;
      this.generalFormType = FormType.Create;
    }
    this.getData();
  }

  onDeleteClient() {
    this.confirmService.confirm(
      'Are you sure you want to delete this item?',
      () => {
        this.clientService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete successfully');
            this.getData();
            return;
          }
          this.toastService.error(res.message);
        });
      },
      () => {},
    );
  }

  getData(event?: PTableLoadModel) {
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

    const body = {
      pageNumber,
      pageSize: this.pageSize,
      id,
    };
    this.clientService.list(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as ClientTableModel[];
        this.totalRecords = res.total!;
      }
    });
  }

  onViewGeneralInfo() {
    this.leadId = undefined;
    this.generalFormType = FormType.Update;
    this.showClientGeneralForm = true;
  }

  onViewBusinessInfo() {
    this.generalFormType = FormType.Update;
    this.showBusinessForm = true;
  }

  onViewProductionInfo() {
    this.generalFormType = FormType.Update;
    this.showProductionForm = true;
  }

  onViewInvoicingInfo() {
    this.generalFormType = FormType.Update;
    this.showInvoicingForm = true;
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
      this.toastService.error(res.message);
    });
  }

  onExport() {
    const pageNumber = Math.round(this.first / this.pageSize + 1);
    const body = {
      pageNumber,
      pageSize: this.pageSize,
    };
    this.clientService.export(body).subscribe((blob: Blob) => {
      const date = DatetimeHelper.dateToDateStr(new Date(), DatetimeHelper.DATE_FILE_FORMAT);
      DownloadHelper.downloadFile(blob, `GO_ListClient_${date}.xlsx`);
    });
  }

  onQuickSearchChange() {
    console.log(this.selectedQuickClient);
    if (typeof this.selectedQuickClient == 'string') {
      return;
    }
    this.getData();
  }
}
