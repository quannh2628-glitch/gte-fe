import { Component, OnInit } from '@angular/core';
import { PermissionEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { CategoryModel } from '@model/category/category.model';
import { AppService } from '@service/app.service';
import { CategoryService } from '@service/category.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CategoryTableColumns } from '../../config/category-management.config';

@Component({
  selector: 'app-category-manage',
  templateUrl: './category-manage.component.html',
  styleUrl: './category-manage.component.scss',
})
export class CategoryManageComponent implements OnInit {
  categoryTypeList: OptionModel[] = [];
  selectedType?: number;
  data: CategoryModel[] = [];
  columns: TableColumModel[] = [...CategoryTableColumns];
  selectedRow?: CategoryModel;
  showForm = false;

  constructor(
    private categoryService: CategoryService,
    private categoryTypeService: AppService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {}

  ngOnInit(): void {
    this.categoryTypeService.getCategoryTypeList();
    this.categoryTypeService.categoryTypeList$.subscribe((typeList: OptionModel[]) => {
      if (typeList?.length !== 0) {
        this.categoryTypeList = typeList;
        this.selectedType = typeList[0].value as number;
        this.getCategoryList();
      }
    });
  }

  public getCategoryList() {
    this.categoryService.list(this.selectedType!).subscribe((res) => {
      if (res.succeeded) {
        this.data = res.data;
        return;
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
      () => {
        this.categoryService.delete(this.selectedRow?.id!).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Delete successfully');
            this.getCategoryList();
            return;
          }
          this.toastService.error(res.message);
        });
      },
      () => {},
    );
  }

  onEdit() {
    this.showForm = true;
  }
  get permissionEnum() {
    return PermissionEnum;
  }
}
