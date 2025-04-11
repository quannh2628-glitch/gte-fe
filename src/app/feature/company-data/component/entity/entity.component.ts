import { Component, OnInit } from '@angular/core';
import { EntityModel } from '@model/company-data/entity.model';
import { AppService } from '@service/app.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { EntityService } from '@service/entity.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { EntityTableColumns } from '../../config/entity.config';

@Component({
  selector: 'app-entity',
  templateUrl: './entity.component.html',
  styleUrl: './entity.component.scss',
})
export class EntityComponent extends ITableLayoutComponent<EntityModel> implements OnInit {
  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  getByPage$(param: any): Observable<any> {
    return this.entityService.getPage(param.pageNumber, this.pageSize);
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): EntityModel {
    return item as EntityModel;
  }

  columns = EntityTableColumns;

  showEntityForm = false;
  showBankInfoForm = false;

  constructor(
    private appService: AppService,
    private entityService: EntityService,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(entityService, toastService, confirmService);
  }

  ngOnInit(): void {
    this.appService.getCurrencyList();
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showEntityForm = true;
  }

  onEdit() {
    this.showEntityForm = true;
  }

  onShowBankInfo() {
    this.showBankInfoForm = true;
  }
}
