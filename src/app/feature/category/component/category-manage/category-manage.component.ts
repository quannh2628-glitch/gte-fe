import { Component, OnInit } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { PTableLoadModel } from '@model/base/p-table-load.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { CategoryModel } from '@model/category/category.model';
import { AppService } from '@service/app.service';
import { CategoryService } from '@service/category.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { get } from 'lodash';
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
  first = 0;
  pageSize = 10;
  totalRecords = 0;
  selectedRow?: CategoryModel;
  showForm = false;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;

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
        this.getData();
      }
    });
  }

  public getData(event?: PTableLoadModel) {
    if (!this.selectedType) {
      return;
    }
    let pageNumber = 1;
    if (event) {
      this.pageSize = event.rows;
      pageNumber = Math.round(event.first / event.rows + 1);
    }
    this.categoryService.list(this.selectedType!, pageNumber, this.pageSize).subscribe((res) => {
      if (res.succeeded) {
        this.data = res.data;
        this.totalRecords = res.totalRecords;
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
            this.getData();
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

  protected readonly get = get;
}
