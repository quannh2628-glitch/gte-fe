import { Component } from '@angular/core';
import { PermissionEnum } from '@enum/permission.enum';
import { ClientModel } from '@model/client/client.model';

@Component({
  selector: 'app-client-manage',
  templateUrl: './client-manage.component.html',
  styleUrl: './client-manage.component.scss',
})
export class ClientManageComponent {
  columns: any[] = [];
  data: ClientModel[] = [];
  selectedRow?: ClientModel;
  showClientForm: boolean = false;

  get permissionEnum() {
    return PermissionEnum;
  }

  onViewClient() {
    this.showClientForm = true;
  }

  onDeleteClient() {}

  getClientList() {}
}
