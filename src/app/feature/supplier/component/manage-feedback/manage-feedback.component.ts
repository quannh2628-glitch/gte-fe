import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { RoleEnum } from '@enum/permission.enum';
import { ActBtnCancel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { AppState } from '../../../../shared/state/app.state';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { FeedbackDropdownService } from '../../resolver/feedback-dropdown.service';
import { SupplierFeedbackService } from '../../service/supplier-feedback.service';

@Component({
  selector: 'app-manage-feedback',
  templateUrl: './manage-feedback.component.html',
  styleUrl: './manage-feedback.component.scss',
})
export class ManageFeedbackComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  actionList = [{ ...ActBtnCancel, command: () => this.onClose() }];
  user?: UserModel;
  roles: string[] = [];
  mForm: FormGroup;
  submitted: boolean[] = [];
  dateFormat = DatetimeHelper.P_DATE_FORMAT;

  constructor(
    private appState: AppState,
    private fb: FormBuilder,
    public dropdown: FeedbackDropdownService,
    private service: SupplierFeedbackService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.user = this.appState.profile()!;
    this.roles = this.user?.roles || [];
    this.mForm = this.fb.group({
      feedbacks: this.fb.array([]),
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.service.getFeedbacks(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          (res.data || []).forEach((item: any) => {
            this.feedbacks.push(
              this.fb.group({
                id: [item.id],
                vm: [{ value: this.user?.engName, disabled: true }],
                dateCreated: [{ value: DatetimeHelper.dateStrToDate(item.dateCreated), disabled: true }],
                sourceLanguage: [item.sourceLanguage, [Validators.required]],
                targetLanguage: [item.targetLanguage, [Validators.required]],
                domainIds: [item.domainIds],
                content: [item.content],
              }),
            );
            this.submitted.push(true);
          });
          if (this.submitted.length === 0) {
            this.initFeedback();
          }
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  ngOnInit(): void {}

  initFeedback() {
    this.feedbacks.push(
      this.fb.group({
        id: [null],
        vm: [{ value: this.user?.engName, disabled: true }],
        dateCreated: [{ value: new Date(), disabled: true }],
        sourceLanguage: ['', [Validators.required]],
        targetLanguage: ['', [Validators.required]],
        domainIds: [[]],
        content: [''],
      }),
    );
    this.submitted.push(false);
  }
  onClose() {
    this.visibleChange.emit(false);
  }

  get feedbacks() {
    return this.mForm.get('feedbacks') as FormArray;
  }

  get feedbackControls() {
    return this.feedbacks.controls as FormGroup[];
  }

  onAdd(idx: number) {
    this.feedbacks.insert(
      idx + 1,
      this.fb.group({
        id: [null],
        vm: [{ value: this.user?.engName, disabled: true }],
        dateCreated: [{ value: new Date(), disabled: true }],
        sourceLanguage: ['', [Validators.required]],
        targetLanguage: ['', [Validators.required]],
        domainIds: [[]],
        content: [''],
      }),
    );
    this.submitted.splice(idx + 1, 0, false);
  }

  onRemove(idx: number) {
    const form = this.feedbacks.at(idx);
    const id = form.get('id')?.value;
    if (id) {
      this.confirmService.confirmDelete().subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.feedbacks.removeAt(idx);
          this.submitted.splice(idx, 1);
          this.service.delete(id).subscribe((res: ApiResponseModel) => {
            if (res.succeeded) {
              this.toastService.success('Feedback is deleted!');
              return;
            }
            this.toastService.responseError(res);
          });
        }
      });
    } else {
      this.feedbacks.removeAt(idx);
      this.submitted.splice(idx, 1);
    }
  }

  get authorLabel() {
    return this.user?.roles?.includes(RoleEnum.VM) ? 'VM' : 'AM/PM';
  }

  onSave(idx: number) {
    this.submitted[idx] = true;
    const item = this.feedbacks.at(idx);
    if (!item.valid) {
      return;
    }
    const id = item.get('id')?.value;
    if (id) {
      this.service.update(id, item.value).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Feedback is saved!');
          return;
        }
        this.toastService.responseError(res);
      });
    } else {
      this.service.create(this.item!.id, [item.value]).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const [data] = res.data;
          this.toastService.success('Feedback is saved!');
          item.get('id')?.setValue(data.id);
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }
}
