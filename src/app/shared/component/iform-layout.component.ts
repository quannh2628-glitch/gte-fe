import { Directive, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { FormType } from '@enum/layout.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { CrudService } from '@service/crud-service';
import { ToastService } from '@service/toast.service';
import { BehaviorSubject } from 'rxjs';

@Directive()
export abstract class IFormLayoutComponent<T> implements OnChanges {
  @Input() visible = false;
  @Input() item?: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();

  abstract needDetail: boolean;
  abstract needReload: boolean;
  abstract createdMessage: string;
  abstract updatedMessage: string;

  detail?: T | any;
  mForm!: FormGroup;
  submitted = false;
  closeAfterCreate = true;
  created$ = new BehaviorSubject(0);

  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  formType = FormType;
  dateFormat = 'M dd, yy';

  abstract initForm(): void;

  abstract identify(): string | number;

  abstract toModel(data: any): T;

  abstract onGetDetailSuccess(data?: any): void;

  abstract onSave(): void;

  abstract isChanged(): boolean;

  constructor(
    protected service: CrudService,
    protected fb: FormBuilder,
    protected toastService: ToastService,
    protected confirmService: ConfirmDialogService,
  ) {
    this.initForm();
  }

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
        this.onGetDetailSuccess(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.reload.emit();
          this.visibleChange.emit(false);
          return;
        }
      });
    } else {
      this.reload.emit();
      this.visibleChange.emit(false);
    }
  }

  protected create(body = this.mForm!.value) {
    this.service.create(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.createdMessage);
        if (this.closeAfterCreate) {
          this.needReload && this.reload.emit();
          this.visibleChange.emit(false);
        } else {
          this.created$.next(Math.random());
        }
        return;
      }
      this.toastService.responseError(res);
    });
  }

  protected update(body = this.mForm!.value) {
    this.service.update(this.identify(), body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(this.updatedMessage);
        this.needReload && this.reload.emit();
        this.visibleChange.emit(false);
        return;
      }
      this.toastService.responseError(res);
    });
  }
}
