import { Component } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { CategoryTableColumns, CategoryTypeList } from '../../config/category-management.config';

@Component({
  selector: 'app-category-manage',
  templateUrl: './category-manage.component.html',
  styleUrl: './category-manage.component.scss',
})
export class CategoryManageComponent {
  categoryTypeList: OptionModel[] = [...CategoryTypeList];
  categoryList: any[] = [];
  columnList: TableColumModel[] = [...CategoryTableColumns];
}
