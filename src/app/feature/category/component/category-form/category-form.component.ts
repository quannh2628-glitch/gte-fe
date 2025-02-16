import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CategoryModel } from '@model/category/category.model';
import { CategoryService } from '@service/category.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss',
})
export class CategoryFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: CategoryModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  submitted = false;

  get index() {
    return this.mForm.get('index') as FormControl;
  }

  get name() {
    return this.mForm.get('name') as FormControl;
  }

  get description() {
    return this.mForm.get('description') as FormControl;
  }

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      index: [null, [Validators.required]],
      name: ['', [Validators.required]],
      description: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.mForm.patchValue(this.item!);
    }
  }

  onClose() {}

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    if (this.item) {
      this.categoryService.update(this.item.id, this.mForm.value).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
        this.toastService.error(res.message);
      });
      return;
    }
    this.categoryService.create(this.mForm.value).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.error(res.message);
    });
  }
}
