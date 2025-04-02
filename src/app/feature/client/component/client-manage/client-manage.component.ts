import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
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
  showClientForm: boolean = false;
  showClientGeneralForm: boolean = false;
  showBusinessForm: boolean = false;
  showProductionForm: boolean = false;
  showInvoicingForm: boolean = false;
  leadId?: string;
  generalFormType: FormType = FormType.Update;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;
  keyword = '';
  permissionEnum = PermissionEnum;

  constructor(
    public clientDataService: ClientDataService,
    private clientService: ClientService,
    private activatedRoute: ActivatedRoute,
  ) {
    const dropdownData = this.activatedRoute.snapshot.data['dropdownItems'];
    console.log(dropdownData);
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
  onViewClient() {
    this.showClientGeneralForm = true;
  }

  onDeleteClient() {}

  getData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    const body = {
      pageNumber,
      pageSize: this.pageSize,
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
}
