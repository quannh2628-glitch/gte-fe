import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { RoleEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ActBtnApprove, ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { FileModel } from '@model/file.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { FileService } from '@service/file.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { ObjectHelper } from '../../../../shared/helper/object.helper';
import { AppState } from '../../../../shared/state/app.state';
import { SupplierFileEnum } from '../../enum/supplier.enum';
import { SupplierDetailModel } from '../../model/supplier-detail.model';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { EditDropdownService } from '../../resolver/edit-dropdown.service';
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
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  supplierFiles: any = {
    [SupplierFileEnum.LastestCV]: null,
    [SupplierFileEnum.LastestBusiness]: null,
    [SupplierFileEnum.Passport]: null,
    [SupplierFileEnum.BusinessLicense]: null,
    [SupplierFileEnum.SignedContract]: null,
    [SupplierFileEnum.SignedNDA]: null,
    [SupplierFileEnum.SignedSLA]: null,
    [SupplierFileEnum.DegreeCertificates]: null,
    [SupplierFileEnum.BlindCV]: null,
  };

  supplierFileEnum = SupplierFileEnum;
  user: UserModel;

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    public dropdown: EditDropdownService,
    private appState: AppState,
    private fileService: FileService,
  ) {
    this.user = this.appState.profile()!;
    this.mForm = this.fb.group({
      fullName: ['', Validators.required],
      shortName: [{ value: '', disabled: true }],
      code: [{ value: '', disabled: true }],
      dateOfBirth: [''],
      gender: [CommonHelper.defaultValue(this.dropdown.genders)],
      contactPoint: [''],
      location: [null],
      address: [''],
      nationality: [null],
      nativeLanguageId: [null],
      taxCode: [''],
      idNumber: [''],
      onboardingDate: ['', Validators.required],
      vmInchargeId: [null, Validators.required],
      availability: [null, Validators.required],
      level: ['', Validators.required],
      status: [null, Validators.required],
      currencyId: [null, Validators.required],
      email: ['', [Validators.required, Validators.email]],
      secondEmail: ['', [Validators.email]],
      phoneNumber: [''],
      instantMessengers: this.fb.array([]),
      catToolIds: [''],
      paymentTerm: [60, Validators.required],
      dayType: [CommonHelper.defaultValue(this.dropdown.paymentTerms), Validators.required],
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
    this.dateOfBirth.setValue(this.detail?.dob ? DatetimeHelper.dateStrToDate(this.detail!.dob) : null);
    this.gender.setValue(this.detail?.gender);
    this.contactPoint.setValue(this.detail?.contactPoint);
    this.location.setValue(this.detail?.location);
    this.address.setValue(this.detail?.address);
    this.nationality.setValue(this.detail?.nationality);
    this.nativeLanguageId.setValue(this.detail?.nativeLanguageId);
    this.taxCode.setValue(this.detail?.taxCode);
    this.idNumber.setValue(this.detail?.idNumber);
    this.onboardingDate.setValue(this.detail?.onboardingDate ? DatetimeHelper.dateStrToDate(this.detail.onboardingDate) : null);
    this.vmInchargeId.setValue(this.detail?.vmInchargeId);
    this.availability.setValue(this.detail?.availability);
    this.level.setValue([this.detail?.level]);
    this.status.setValue(this.detail?.status);
    this.currencyId.setValue(this.detail?.currencyId);
    this.email.setValue(this.detail?.email);
    this.secondEmail.setValue(this.detail?.secondEmail);
    this.phoneNumber.setValue(this.detail?.phoneNumber);
    this.catToolIds.setValue(this.detail?.catToolIds);
    this.paymentTerm.setValue(this.detail?.paymentTerm || null);
    this.dayType.setValue(this.detail?.dayType || null);

    // Clear existing messenger controls
    if (this.detail?.instantMessengers?.length !== 0) {
      this.instantMessengers.removeAt(0);
      this.detail?.instantMessengers?.forEach((messenger) => {
        this.instantMessengers.push(
          this.fb.group({
            contactType: [messenger.contactType],
            contactContent: [messenger.contactContent],
          }),
        );
      });
    } else {
      this.instantMessengers.push(
        this.fb.group({
          contactType: [''],
          contactContent: [''],
        }),
      );
    }
    if (this.detail?.lastestCv) {
      this.supplierFiles[SupplierFileEnum.LastestCV] = {
        id: this.detail.lastestCv.id,
        name: this.detail.lastestCv.name,
        dateTime: this.detail.lastestCv.dateTime,
        file: new File([], this.detail.lastestCv.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.lastestBusiness) {
      this.supplierFiles[SupplierFileEnum.LastestBusiness] = {
        id: this.detail.lastestBusiness.id,
        name: this.detail.lastestBusiness.name,
        dateTime: this.detail.lastestBusiness.dateTime,
        file: new File([], this.detail.lastestBusiness.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.businessLicense) {
      this.supplierFiles[SupplierFileEnum.BusinessLicense] = {
        id: this.detail.businessLicense.id,
        name: this.detail.businessLicense.name,
        dateTime: this.detail.businessLicense.dateTime,
        file: new File([], this.detail.businessLicense.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }

    if (this.detail?.passport) {
      this.supplierFiles[SupplierFileEnum.Passport] = {
        id: this.detail.passport.id,
        name: this.detail.passport.name,
        dateTime: this.detail.passport.dateTime,
        file: new File([], this.detail.passport.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.signedContract) {
      this.supplierFiles[SupplierFileEnum.SignedContract] = {
        id: this.detail.signedContract.id,
        name: this.detail.signedContract.name,
        dateTime: this.detail.signedContract.dateTime,
        file: new File([], this.detail.signedContract.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.signedNda) {
      this.supplierFiles[SupplierFileEnum.SignedNDA] = {
        id: this.detail.signedNda.id,
        name: this.detail.signedNda.name,
        dateTime: this.detail.signedNda.dateTime,
        file: new File([], this.detail.signedNda.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.signedSla) {
      this.supplierFiles[SupplierFileEnum.SignedSLA] = {
        id: this.detail.signedSla.id,
        name: this.detail.signedSla.name,
        dateTime: this.detail.signedSla.dateTime,
        file: new File([], this.detail.signedSla.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.degreeCertificates) {
      this.supplierFiles[SupplierFileEnum.DegreeCertificates] = {
        id: this.detail.degreeCertificates.id,
        name: this.detail.degreeCertificates.name,
        dateTime: this.detail.degreeCertificates.dateTime,
        file: new File([], this.detail.degreeCertificates.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }
    if (this.detail?.blindcv) {
      this.supplierFiles[SupplierFileEnum.BlindCV] = {
        id: this.detail.blindcv.id,
        name: this.detail.blindcv.name,
        dateTime: this.detail.blindcv.dateTime,
        file: new File([], this.detail.blindcv.name, {
          type: 'application/octet-stream',
          lastModified: new Date().getTime(),
        }),
      };
    }

    if (this._canApprove()) {
      this.actionList.unshift({
        ...ActBtnApprove,
        label: this.detail?.isApproved ? 'Unapprove' : 'Approve',
        command: () => this.onApprove(),
      });
    }
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirm: boolean) => {
        if (confirm) {
          this.visibleChange.emit(false);
        }
      });
    } else {
      this.visibleChange.emit(false);
    }
  }

  private isChanged() {
    if (this.detail?.fullName !== this.fullName.value) {
      return true;
    }
    if (this.detail?.dateOfBirth && !this.dateOfBirth.value) {
      return true;
    }
    if (this.detail?.dateOfBirth && !this.dateOfBirth.value) {
      return true;
    }
    if (
      this.detail?.dateOfBirth &&
      this.dateOfBirth.value &&
      this.detail?.dateOfBirth !== DatetimeHelper.dateToDateStr(this.dateOfBirth.value)
    ) {
      return true;
    }
    if (this.detail?.gender !== this.gender.value) {
      return true;
    }
    if (this.detail!.contactPoint !== this.contactPoint.value) {
      return true;
    }
    if (this.detail!.location !== this.location.value) {
      return true;
    }
    if (this.detail!.address !== this.address.value) {
      return true;
    }
    if (this.detail!.nationality !== this.nationality.value) {
      return true;
    }
    if (this.detail!.nativeLanguageId !== this.nativeLanguageId.value) {
      return true;
    }
    if (this.detail!.taxCode !== this.taxCode.value) {
      return true;
    }
    if (this.detail!.idNumber !== this.idNumber.value) {
      return true;
    }
    if (this.detail!.onboardingDate !== DatetimeHelper.dateToDateStr(this.onboardingDate.value)) {
      return true;
    }
    if (this.detail!.availability !== this.availability.value) {
      return true;
    }
    if (this.detail!.vmInchargeId !== this.vmInchargeId.value) {
      return true;
    }
    if (this.detail!.level !== this.level.value[0]) {
      return true;
    }
    if (this.detail!.status !== this.status.value) {
      return true;
    }
    if (this.detail!.currencyId !== this.currencyId.value) {
      return true;
    }
    if (this.detail!.email !== this.email.value) {
      return true;
    }
    if (this.detail!.secondEmail !== this.secondEmail.value) {
      return true;
    }
    if (this.detail!.phoneNumber !== this.phoneNumber.value) {
      return true;
    }
    const instantMessengers = this.detail!.instantMessengers;
    const fInstantMessengers = this.instantMessengers.getRawValue().filter((item: any) => {
      return item.contactType && item.contactContent;
    });
    if (!_.isEqual(instantMessengers, fInstantMessengers)) {
      return true;
    }
    if (!_.isEqual(this.detail?.catToolIds, this.catToolIds.value)) {
      return true;
    }
    if (this.detail?.paymentTerm !== this.paymentTerm.value) {
      return true;
    }
    if (this.detail?.dayType !== this.dayType.value) {
      return true;
    }
    return false;
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const instantMessengers = this.instantMessengers.getRawValue().filter((item: any) => {
      return item.contactType && item.contactContent;
    });

    const body = {
      ...ObjectHelper.trimObject(ObjectHelper.trimObject(this.mForm.value)), // this.mForm.value,
      level: this.level.value[0],
      dateOfBirth: this.dateOfBirth.value ? DatetimeHelper.dateToDateStr(this.dateOfBirth.value) : null,
      onboardingDate: this.onboardingDate.value ? DatetimeHelper.dateToDateStr(this.onboardingDate.value) : null,
      instantMessengers,
    };
    this.supplierService.update(this.detail!.id, body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Supplier is updated!');
        this.detail = res.data;
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onAddMessenger(idx: number) {
    this.instantMessengers.insert(
      idx + 1,
      this.fb.group({
        contactType: [null],
        contactContent: [''],
      }),
    );
  }

  onRemoveMessenger(idx: number) {
    this.instantMessengers.removeAt(idx);
  }

  onChangeLevel(value: any) {
    this.level.setValue([value]);
  }

  onUploadFile(file: File | null, fileType: SupplierFileEnum) {
    if (!file) {
      // delete file
      const currentFile = this.supplierFiles[fileType];
      if (currentFile) {
        this.fileService.deleteFile(currentFile.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.supplierFiles[fileType] = null;
            return;
          }
          this.toastService.responseError(res);
        });
      }
      return;
    }
    const formData = new FormData();
    formData.append('type', fileType);
    formData.append('supplierFile', file!);
    this.supplierService.uploadFile(this.item!.id, formData).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.supplierFiles[fileType] = {
          id: res.data.id,
          name: res.data.name,
          dateTime: res.data.dateTime,
          file: new File([], res.data.name, {
            type: 'application/octet-stream',
            lastModified: new Date().getTime(),
          }),
        };
      }
    });
  }

  onDownloadFile(file: FileModel | undefined) {
    if (!file || !file.id) {
      return;
    }
    this.supplierService.download(file.id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, file.name);
    });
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

  get dateOfBirth() {
    return this.mForm.get('dateOfBirth') as FormControl;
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

  get instantMessengers() {
    return this.mForm.get('instantMessengers') as FormArray;
  }

  private onApprove() {
    if (!this.detail) {
      return;
    }
    this.supplierService.approve(this.detail!.id, !this.detail!.isApproved).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail!.isApproved = !this.detail!.isApproved;
        this.toastService.success(`Supplier Profile is ${this.detail!.isApproved ? 'approved' : 'unapproved'}!`);
        this.actionList.shift();
        this.actionList.unshift({
          ...ActBtnApprove,
          label: this.detail!.isApproved ? 'Unapprove' : 'Approve',
          command: () => this.onApprove(),
        });
        return;
      }
      this.toastService.responseError(res);
    });
  }

  private _canApprove() {
    const roles = this.user?.roles || [];
    return roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.VM);
  }
}
