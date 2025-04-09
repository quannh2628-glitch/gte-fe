import { Directive, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { CrudService } from '@service/crud-service';
import { ToastService } from '@service/toast.service';
import { BehaviorSubject } from 'rxjs';

@Directive()
export abstract class IFormLayoutComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: any;
  @Output() visibleChange = new EventEmitter();
  @Output() changed = new EventEmitter();
  detail: any;
  mForm: any;
  createdMessage = 'common.message.add.success';
  updatedMessage = 'common.message.update.success';
  closeAfterCreate = true;
  $create = new BehaviorSubject(0);

  constructor(
    protected needDetail = true,
    protected fb: FormBuilder,
    protected service: CrudService,
    protected toastService: ToastService,
  ) {
    this.initForm();
  }

  abstract initForm(): void;

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (this.needDetail && item && item.currentValue) {
      this.getDetail();
    }
  }

  getDetail() {
    this.service.getById(this.identify()).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail = this.toModel(res.data);
        this.onGetDetailSuccess();
        return;
      }
      this.toastService.error(res.message);
    });
  }

  protected abstract toModel(data: any): any;

  onCancel() {
    this.visibleChange.emit(false);
  }

  abstract onSave(): void;

  protected create(body = this.mForm.value) {
    this.service.create(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.createdMessage);
        this.changed.emit();
        if (this.closeAfterCreate) {
          this.visibleChange.emit(false);
        } else {
          this.$create.next(Math.random());
        }
        return;
      }
      this.toastService.error(res.message);
    });
  }

  protected update(body = this.mForm.value) {
    this.service.update(this.identify(), body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.updatedMessage);
        this.changed.emit();
        this.visibleChange.emit(false);
        return;
      }
      this.toastService.error(res.message);
    });
  }

  abstract onGetDetailSuccess(): void;

  abstract identify(): string | number;
}
