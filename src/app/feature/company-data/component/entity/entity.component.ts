import { Component, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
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
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: EntityModel;
  showEntityForm = false;
  showBankInfoForm = false;
  buttonType = ButtonType;
  permissionEnum = PermissionEnum;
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

  loadData(event?: PTableLoadModel) {
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.entityService.list(pageNumber, this.pageSize).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as EntityModel[];
        this.totalRecords = res.total!;
      }
    });
  }

  onShowBankInfo() {
    this.showBankInfoForm = true;
  }
}
