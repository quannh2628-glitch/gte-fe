import { Component, Input, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CategoryModel } from '@model/category/category.model';
import { CategoryService } from '@service/category.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { IFormLayoutComponent } from '../../../../shared/component/iform-layout.component';
import { ObjectHelper } from '../../../../shared/helper/object.helper';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss',
})
export class CategoryFormComponent extends IFormLayoutComponent<CategoryModel> implements OnChanges {
  @Input() typeId?: number;

  createdMessage = 'Item is created!';
  updatedMessage = 'Item is updated!';

  identify(): string | number {
    return this.item.id;
  }

  initForm(): void {
    this.mForm = this.fb.group({
      name: ['', [Validators.required]],
      description: [''],
    });
  }

  needDetail = true;
  needReload = true;

  onGetDetailSuccess(data: any): void {
    this.mForm.patchValue(this.detail!);
  }

  toModel(data: any): CategoryModel {
    return data as CategoryModel;
  }

  constructor(
    private categoryService: CategoryService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
  ) {
    super(categoryService, fb, toastService, confirmService);
  }

  override isChanged(): boolean {
    if (!this.detail && ObjectHelper.isTrulyEmpty(this._getBody())) {
      return false;
    }
    return !_.isEqual(this.detail, this._getBody());
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    if (this.item) {
      this.categoryService.update(this.item.id, this.mForm.value).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success(this.updatedMessage);
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
        this.toastService.responseError(res);
      });
      return;
    }
    this.categoryService.create(this.typeId!, this.mForm.value).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.createdMessage);
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  _getBody() {
    return {
      id: this.item?.id,
      ...this.mForm.value,
    };
  }

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  get description() {
    return this.mForm.get('description') as FormControl;
  }
}
