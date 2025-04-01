import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ClientModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ClientTableColumns } from '../../config/client.config';
import { ClientDataService } from '../../service/client-data.service';

@Component({
  selector: 'app-client-manage',
  templateUrl: './client-manage.component.html',
  styleUrl: './client-manage.component.scss',
  providers: [ClientDataService],
})
export class ClientManageComponent {
  columns: any[] = [...ClientTableColumns];
  data: ClientModel[] = [];
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: ClientModel;
  showClientForm: boolean = false;
  showClientGeneralForm: boolean = false;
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

  onViewClient() {
    this.showClientGeneralForm = true;
  }

  onDeleteClient() {}

  getData() {}
}
