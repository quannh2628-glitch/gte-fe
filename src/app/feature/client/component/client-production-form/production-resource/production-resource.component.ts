import { Component, Input } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { TableColumModel } from '@model/base/table-colum.model';
import { ProductionResourceModel } from '@model/client/production-resource.model';
import { ProductionResourceTableColumns } from '../../../config/production-resource.config';

@Component({
  selector: 'app-production-resource',
  templateUrl: './production-resource.component.html',
  styleUrl: './production-resource.component.scss',
})
export class ProductionResourceComponent {
  @Input() selected = false;
  @Input() canEdit = false;
  columns: TableColumModel[] = [...ProductionResourceTableColumns];
  data: ProductionResourceModel[] = [];
  showForm: boolean = false;
  selectedRow?: ProductionResourceModel;
  buttonType = ButtonType;

  onAdd() {
    this.showForm = true;
  }
}
