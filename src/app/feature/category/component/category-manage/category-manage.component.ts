import { Component, OnInit } from '@angular/core';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { CategoryModel } from '@model/category/category.model';
import { CategoryService } from '@service/category.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CategoryTableColumns, CategoryTypeList } from '../../config/category-management.config';

@Component({
  selector: 'app-category-manage',
  templateUrl: './category-manage.component.html',
  styleUrl: './category-manage.component.scss',
})
export class CategoryManageComponent implements OnInit {
  categoryTypeList: OptionModel[] = [...CategoryTypeList];
  data: CategoryModel[] = [];
  columns: TableColumModel[] = [...CategoryTableColumns];
  selectedRow?: CategoryModel;
  showForm = false;

  constructor(
    private categoryService: CategoryService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {}

  ngOnInit(): void {
    this.getCategoryList();
  }

  public getCategoryList() {
    this.categoryService.list().subscribe((res) => {
      if (res.succeeded) {
        this.data = res.data;
      }
      this.toastService.error(res.message);
    });
  }

  onAdd() {
    this.selectedRow = undefined;
    this.showForm = true;
  }

  onDelete() {
    this.confirmService.confirm(
      'Are you sure you want to delete this item?',
      () => {},
      () => {},
    );
  }

  onEdit() {
    this.showForm = true;
  }
}
