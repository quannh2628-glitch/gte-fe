import { Component, OnInit } from '@angular/core';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { EntityModel } from '@model/company-data/entity.model';
import { AppService } from '@service/app.service';
import { EntityService } from '@service/entity.service';
import { EntityTableColumns } from '../../config/entity.config';

@Component({
  selector: 'app-entity',
  templateUrl: './entity.component.html',
  styleUrl: './entity.component.scss',
})
export class EntityComponent implements OnInit {
  data: EntityModel[] = [];
  columns = EntityTableColumns;
  selectedRow?: EntityModel;
  showEntityForm = false;
  showBankInfoForm = false;
  constructor(
    private appService: AppService,
    private entityService: EntityService,
  ) {}

  ngOnInit(): void {
    this.appService.getCurrencyList();
    this.loadData();
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showEntityForm = true;
  }

  onEdit() {
    this.showEntityForm = true;
  }

  onDelete() {}

  loadData() {
    this.entityService.list().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data;
      }
    });
  }

  onSelectRow($event: EntityModel) {
    this.selectedRow = $event;
  }

  onShowBankInfo() {
    this.showBankInfoForm = true;
  }

  get permissionEnum() {
    return PermissionEnum;
  }
}
