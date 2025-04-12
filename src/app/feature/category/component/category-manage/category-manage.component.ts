import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { CategoryModel } from '@model/category/category.model';
import { CategoryService } from '@service/category.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { Observable } from 'rxjs';
import { ITableLayoutComponent } from '../../../../shared/component/itable-layout.component';
import { CategoryTableColumns } from '../../config/category-management.config';

@Component({
  selector: 'app-category-manage',
  templateUrl: './category-manage.component.html',
  styleUrl: './category-manage.component.scss',
})
export class CategoryManageComponent extends ITableLayoutComponent<CategoryModel> implements OnInit {
  deleteConfirmMessage = 'Are you sure you want to delete this item?';
  deleteSuccessMessage = 'Delete successfully';

  categoryTypeList: OptionModel[] = [];
  selectedType?: number;
  columns: TableColumModel[] = [...CategoryTableColumns];

  getByPage$(param: any): Observable<any> {
    return this.categoryService.getPage({
      type: this.selectedType!,
      ...param,
    });
  }

  identify(): any {
    return this.selectedItem?.id;
  }

  toTableModel(item: any): CategoryModel {
    return item as CategoryModel;
  }

  constructor(
    private categoryService: CategoryService,
    private activatedRoute: ActivatedRoute,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(categoryService, toastService, confirmService);
    this.categoryTypeList = this.activatedRoute.snapshot.data['categoryTypeList'];
    this.selectedType = this.categoryTypeList[0]?.value as number;
  }

  ngOnInit(): void {}

  onAdd() {
    this.selectedItem = undefined;
    this.showForm = true;
  }

  onEdit() {
    this.showForm = true;
  }
}
