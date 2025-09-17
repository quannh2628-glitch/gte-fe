import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ObjectHelper } from '../../../../shared/helper/object.helper';
import { AppState } from '../../../../shared/state/app.state';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-supplier-form',
  templateUrl: './supplier-form.component.html',
  styleUrl: './supplier-form.component.scss',
})
export class SupplierFormComponent {
  @Input() visible = false;
  @Input() item?: any;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();

  dialogSize = DialogSize;
  mForm!: FormGroup;
  submitted = false;
  detail: any;
  actionList = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  user?: UserModel;
  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private confirmService: ConfirmDialogService,
    private toastService: ToastService,
    public dropdown: CreateDropdownService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    let vmInCharge = this.dropdown.vmInCharges.find((item) => item.value === this.user!.id)?.value || null;
    if (!vmInCharge) {
      vmInCharge = this._defaultValue(this.dropdown.vmInCharges);
    }
    this.mForm = this.fb.group({
      fullName: ['', Validators.required],
      shortName: ['', Validators.required],
      id: [{ value: '', disabled: true }],
      onboardingDate: [new Date(), Validators.required],
      vmInchargeId: [vmInCharge, Validators.required],
      availability: [this._defaultValue(this.dropdown.availabilities), Validators.required],
      status: [this._defaultValue(this.dropdown.statuses), Validators.required],
      currencyId: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      level: ['', Validators.required],
    });
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
      });
    } else {
      this.visibleChange.emit(false);
      this.reload.emit();
    }
  }

  isChanged(): boolean {
    if (this.id.value) {
      return false;
    }
    return true;
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    this.supplierService
      .create({
        ...ObjectHelper.trimObject(this.mForm.value),
        onboardingDate: DatetimeHelper.dateToDateStr(this.onboardingDate.value),
        level: this.level.value[0],
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Supplier is created!');
          this.detail = res.data;
          this.actionList = [
            {
              ...ActBtnSave,
              label: 'Activate Account',
              placeHolder: 'Activate & Send G-One VP account into to Supplier',
              command: () => this.onActivate(),
            },
            { ...ActBtnCancel, command: () => this.onClose() },
          ];
          this.id.setValue(res.data.code);
          return;
        }
        this.toastService.responseError(res);
      });
  }

  private _defaultValue(list: OptionModel[]) {
    if (list?.length > 0) {
      return list[0].value;
    }
    return null;
  }

  onSupplierLevelChange(value: string | number) {
    this.level.setValue([value]);
  }

  onActivate() {
    this.supplierService.activateAccount(this.detail!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Account is activated and sent to the Supplier!');
        this.onClose();
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onGetShortName() {
    this.shortName.setValue(CommonHelper.generateShortName(this.fullName.value));
  }

  get fullName() {
    return this.mForm.get('fullName') as FormControl;
  }

  get shortName() {
    return this.mForm.get('shortName') as FormControl;
  }

  get id() {
    return this.mForm.get('id') as FormControl;
  }

  get onboardingDate() {
    return this.mForm.get('onboardingDate') as FormControl;
  }

  get vmInchargeId() {
    return this.mForm.get('vmInchargeId') as FormControl;
  }

  get availability() {
    return this.mForm.get('availability') as FormControl;
  }

  get status() {
    return this.mForm.get('status') as FormControl;
  }

  get currencyId() {
    return this.mForm.get('currencyId') as FormControl;
  }

  get email() {
    return this.mForm.get('email') as FormControl;
  }

  get level() {
    return this.mForm.get('level') as FormControl;
  }
}
