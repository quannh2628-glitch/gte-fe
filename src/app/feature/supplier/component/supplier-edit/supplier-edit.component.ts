import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { SizeEnum } from '@enum/size.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ToastService } from '@service/toast.service';
import { SupplierDetailModel } from '../../model/supplier-detail.model';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-supplier-edit',
  templateUrl: './supplier-edit.component.html',
  styleUrl: './supplier-edit.component.scss',
})
export class SupplierEditComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();

  dialogSize = DialogSize;
  dialogMode = DialogMode;
  mForm!: FormGroup;
  submitted = false;
  actionList = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  detail?: SupplierDetailModel;
  buttonType = ButtonType;
  sizeEnum = SizeEnum;

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private toastService: ToastService,
  ) {
    this.mForm = this.fb.group({
      fullName: ['', Validators.required],
      shortName: [{ value: '', disabled: true }],
      code: [{ value: '', disabled: true }],
      dob: [''],
      gender: [''],
      contactPoint: [''],
      location: [''],
      address: [''],
      nationality: [''],
      nativeLanguageId: [''],
      taxCode: [''],
      idNumber: [''],
      onboardingDate: ['', Validators.required],
      vmInchargeId: ['', Validators.required],
      availability: ['', Validators.required],
      level: ['', Validators.required],
      status: ['', Validators.required],
      currencyId: ['', Validators.required],
      email: ['', Validators.required],
      secondEmail: [''],
      phoneNumber: [''],
      instantMessengers: this.fb.array([]),
      catToolIds: [''],
      paymentTerm: ['', Validators.required],
      dayType: ['', Validators.required],
      lastestBusiness: [],
      businessLicense: [],
      passport: [],
      signedContract: [],
      signedNda: [],
      signedLda: [],
      lastestCv: [],
      blindcv: [],
      degreeCertificates: [],
    });
    (this.mForm.get('instantMessengers') as FormArray).push(
      this.fb.group({
        instant: [''],
        detail: [''],
      }),
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.supplierService.getById(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as SupplierDetailModel;
          this.bindFormData();
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  bindFormData(): void {
    this.fullName.setValue(this.detail?.fullName);
    this.shortName.setValue(this.detail?.shortName);
    this.code.setValue(this.detail?.code);
    this.dob.setValue(this.detail?.dob);
    this.gender.setValue(this.detail?.gender);
    this.contactPoint.setValue(this.detail?.contactPoint);
    this.location.setValue(this.detail?.location);
    this.address.setValue(this.detail?.address);
    this.nationality.setValue(this.detail?.nationality);
    this.nativeLanguageId.setValue(this.detail?.nativeLanguageId);
    this.taxCode.setValue(this.detail?.taxCode);
    this.idNumber.setValue(this.detail?.idNumber);
    this.onboardingDate.setValue(this.detail?.onboardingDate);
    this.vmInchargeId.setValue(this.detail?.vmInchargeId);
    this.availability.setValue(this.detail?.availability);
    this.level.setValue(this.detail?.level);
    this.status.setValue(this.detail?.status);
    this.currencyId.setValue(this.detail?.currencyId);
    this.email.setValue(this.detail?.email);
    this.secondEmail.setValue(this.detail?.secondEmail);
    this.phoneNumber.setValue(this.detail?.phoneNumber);
    this.catToolIds.setValue(this.detail?.catToolIds);
    this.paymentTerm.setValue(this.detail?.paymentTerm);
    this.dayType.setValue(this.detail?.dayType);

    // Clear existing messenger controls
    while (this.messenger.length) {
      this.messenger.removeAt(0);
    }

    // Add messenger controls from detail
    // this.detail?.instantMessengers?.forEach(messenger => {
    //   this.messenger.push(
    //     this.fb.group({
    //       instant: [messenger.instant],
    //       detail: [messenger.detail]
    //     })
    //   );
    // });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.visibleChange.emit(false);
  }

  onAddMessenger(idx: number) {
    this.messenger.insert(
      idx,
      this.fb.group({
        instant: [''],
        detail: [''],
      }),
    );
  }

  onRemoveMessenger(idx: number) {
    this.messenger.removeAt(idx);
  }

  get fullName() {
    return this.mForm.get('fullName') as FormControl;
  }

  get shortName() {
    return this.mForm.get('shortName') as FormControl;
  }

  get code() {
    return this.mForm.get('code') as FormControl;
  }

  get dob() {
    return this.mForm.get('dob') as FormControl;
  }

  get gender() {
    return this.mForm.get('gender') as FormControl;
  }

  get contactPoint() {
    return this.mForm.get('contactPoint') as FormControl;
  }

  get location() {
    return this.mForm.get('location') as FormControl;
  }

  get address() {
    return this.mForm.get('address') as FormControl;
  }

  get nationality() {
    return this.mForm.get('nationality') as FormControl;
  }

  get nativeLanguageId() {
    return this.mForm.get('nativeLanguageId') as FormControl;
  }

  get taxCode() {
    return this.mForm.get('taxCode') as FormControl;
  }

  get idNumber() {
    return this.mForm.get('idNumber') as FormControl;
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

  get level() {
    return this.mForm.get('level') as FormControl;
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

  get secondEmail() {
    return this.mForm.get('secondEmail') as FormControl;
  }

  get phoneNumber() {
    return this.mForm.get('phoneNumber') as FormControl;
  }

  get catToolIds() {
    return this.mForm.get('catToolIds') as FormControl;
  }

  get paymentTerm() {
    return this.mForm.get('paymentTerm') as FormControl;
  }

  get dayType() {
    return this.mForm.get('dayType') as FormControl;
  }

  get messenger() {
    return this.mForm.get('instantMessengers') as FormArray;
  }
}
