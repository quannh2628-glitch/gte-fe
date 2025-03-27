import { Component } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ClientModel } from '@model/client/client.model';
import { ClientTableColumns } from '../../config/client.config';

@Component({
  selector: 'app-client-manage',
  templateUrl: './client-manage.component.html',
  styleUrl: './client-manage.component.scss',
})
export class ClientManageComponent {
  columns: any[] = [...ClientTableColumns];
  data: ClientModel[] = [];
  selectedRow?: ClientModel;
  showClientForm: boolean = false;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;
  get permissionEnum() {
    return PermissionEnum;
  }

  onViewClient() {
    this.showClientForm = true;
  }

  onDeleteClient() {}

  getClientList() {}
}
