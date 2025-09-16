import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { ActBtnApprove, ActBtnCancel, ActBtnCreateLeadQuote, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { OptionModel } from '@model/base/option.model';
import { UserModel } from '@model/base/user.model';
import { SalesModel } from '@model/lead-tracking/handler.model';
import { LeadTrackingItemModel } from '@model/lead-tracking/lead-tracking-response.model';
import { LeadContactModel, LeadTrackingModel } from '@model/lead-tracking/lead-tracking.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { LocalStorageService } from '@service/local-storage.service';
import { StaffService } from '@service/staff.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { DownloadHelper } from '../../../../shared/helper/download.helper';
import { AppState } from '../../../../shared/state/app.state';
import { LeadTrackingDataService } from '../../service/lead-tracking-data.service';

@Component({
  selector: 'app-lead-tracking-form',
  templateUrl: './lead-tracking-form.component.html',
  styleUrls: ['./lead-tracking-form.component.scss'],
})
export class LeadTrackingFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item!: LeadTrackingItemModel;
  @Input() customActionList: ActionButtonModel[] = [];

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  isApproved: boolean = false;
  form: FormGroup;
  submitted = false;
  detail?: LeadTrackingModel;
  currentUser?: UserModel;
  proofFile: File | null = null;
  sales: SalesModel[] = [];
  hasProofFile: boolean = false;
  buttonType = ButtonType;

  mktChecked = false;
  salesChecked = false;
  compChecked = false;
  dialogSize = DialogSize;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  selectedTab = 0;
  canApprove: boolean = false;
  noteHistory: string[] = [];
  roles: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.loadLeadDetail(this.item.id);
    } else {
      this.addContactGroup();
    }
  }

  ngOnInit(): void {
    this.loadSalesData();
    this.currentUser = this.localStorageService.getUser();

    const initialSourceType = this.form.get('leadSourceType')?.value;
    this.mktChecked = initialSourceType === 1;
    this.salesChecked = initialSourceType === 2;
    this.compChecked = initialSourceType === 3;
    this.updateActionList();
  }

  updateActionList(): void {
    const isUpdateMode = this.item && this.item.id;

    if (isUpdateMode && this.canApprove) {
      const approveLabel = this.isApproved ? 'Unapprove' : 'Approve';
      this.customActionList = [
        {
          ...ActBtnApprove,
          label: approveLabel,
          command: () => this.onApprove(this.isApproved),
        },
        { ...ActBtnSave, command: () => this.onSave() },
        { ...ActBtnCancel, command: () => this.onClose() },
      ];
    } else {
      this.customActionList = [
        { ...ActBtnSave, command: () => this.onSave() },
        { ...ActBtnCancel, command: () => this.onClose() },
      ];
    }
  }

  constructor(
    private fb: FormBuilder,
    private leadTrackingService: LeadTrackingService,
    private localStorageService: LocalStorageService,
    protected leadTrackingDataService: LeadTrackingDataService,
    private staffService: StaffService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private appState: AppState,
  ) {
    this.canApprove = CommonHelper.hasPermission([PermissionEnum.CRM_LEAD_APR]);
    const user = this.appState.profile()!;
    this.roles = user.roles;
    this.form = this.fb.group({
      leadId: [{ value: '', disabled: true }],
      createdBy: [{ value: this.currentUser?.userName, disabled: true }],
      createDate: [{ value: new Date(), disabled: true }],
      shortName: [{ value: '', disabled: true }],
      companyName: [{ value: '', disabled: !this.isEditable('companyName') }, Validators.required],
      leadCategory: [this._defaultValue(this.leadTrackingDataService.leadCategories), Validators.required],
      onboardingDate: [new Date(), Validators.required],
      handledById: [this._defaultValue(this.leadTrackingDataService.saleAMs), Validators.required],
      country: [this._defaultValue(this.leadTrackingDataService.countries), Validators.required],
      city: [null],
      website: ['', Validators.required],
      emailDomain: ['', Validators.required],
      industryId: [this._defaultValue(this.leadTrackingDataService.industries), Validators.required],
      companySizeId: [this._defaultValue(this.leadTrackingDataService.companySizes), Validators.required],
      entityId: [this._defaultValue(this.leadTrackingDataService.entities), Validators.required],
      currencyId: [this._defaultValue(this.leadTrackingDataService.currencies), Validators.required],
      leadStageId: [this._defaultValue(this.leadTrackingDataService.leadStages), Validators.required],
      leadScore: [this._defaultValue(this.leadTrackingDataService.leadScores), Validators.required],
      leadSourceType: [null],
      leadSourceId: [null],
      leadSourceNote: [null],
      leadSourceOeId: [null],
      note: [null],
      contact: this.fb.array([]),
    });

    this.form.get('leadSourceType')?.valueChanges.subscribe((value) => {
      this.form.patchValue({
        leadSourceId: null,
        leadSourceOeId: null,
      });

      this.mktChecked = value === 1;
      this.salesChecked = value === 2;
      this.compChecked = value === 3;
    });
  }

  loadLeadDetail(id: string) {
    if (!id) return;

    this.leadTrackingService.get(id).subscribe((response: ApiResponseModel) => {
      if (response.succeeded) {
        this.detail = response.data as LeadTrackingModel;
        this.fillFormData();
        this.checkProof();
        this.updateActionList();
        this.noteHistory = (this.detail.noteHistory || '').split('\n');
      } else {
        this.toastService.responseError(response);
      }
    });
  }

  fillFormData() {
    this.isApproved = this.detail!.isApproved;
    this.form.patchValue({
      leadId: this.detail!.code || this.detail!.id || '',
      companyName: this.detail!.companyName,
      createdBy: this.detail!.createdBy,
      leadCategory: this.detail!.leadCategory,
      onboardingDate: this.detail!.onboardingDate ? new Date(this.detail!.onboardingDate) : new Date(),
      handledById: this.detail!.handledById,
      country: this.detail!.country,
      city: this.detail!.city,
      website: this.detail!.website,
      emailDomain: this.detail!.emailDomain,
      industryId: this.detail!.industryId,
      companySizeId: this.detail!.companySizeId,
      entityId: this.detail!.entityId,
      currencyId: this.detail!.currencyId,
      leadStageId: this.detail!.leadStageId,
      leadScore: this.detail!.leadScore,
      leadSourceType: this.detail!.leadSourceType,
      leadSourceId: this.detail!.leadSourceId,
      leadSourceNote: this.detail!.leadSourceNote,
      leadSourceOeId: this.detail!.leadSourceOeId,
      note: this.detail!.note,
      shortName: this.detail!.shortName,
    });

    this.checkControlEditable();
    this.contact.reset();
    if (this.detail!.leadContacts && this.detail!.leadContacts.length > 0) {
      this.detail!.leadContacts.forEach((contact: any) => {
        this.contact.push(
          this.fb.group({
            id: contact.id,
            name: [contact.name, [Validators.required]],
            email: [contact.email, [Validators.required, Validators.email]],
            title: [contact.title],
            phone: [contact.phoneNumber],
          }),
        );
      });
    } else {
      this.addContactGroup();
    }

    this.mktChecked = this.detail!.leadSourceType === 1;
    this.salesChecked = this.detail!.leadSourceType === 2;
    this.compChecked = this.detail!.leadSourceType === 3;
  }

  checkControlEditable() {
    this.isEditable('companyName') ? this.companyName.enable() : this.companyName.disable();
    this.isEditable('leadCategory') ? this.leadCategory.enable() : this.leadCategory.disable();
    this.isEditable('onboardingDate') ? this.onboardingDate.enable() : this.onboardingDate.disable();
    this.isEditable('handledById') ? this.handledById.enable() : this.handledById.disable();
    this.isEditable('country') ? this.country.enable() : this.country.disable();
    this.isEditable('stageCity') ? this.stageCity.enable() : this.stageCity.disable();
    this.isEditable('website') ? this.website.enable() : this.website.disable();
    this.isEditable('emailDomain') ? this.emailDomain.enable() : this.emailDomain.disable();
    this.isEditable('industryId') ? this.industryId.enable() : this.industryId.disable();
    this.isEditable('companySizeId') ? this.companySizeId.enable() : this.companySizeId.disable();
    this.isEditable('contact') ? this.contact.enable() : this.contact.disable();
    this.isEditable('leadStageId') ? this.leadStageId.enable() : this.leadStageId.disable();
    this.isEditable('leadScore') ? this.leadScore.enable() : this.leadScore.disable();
    this.isEditable('entityId') ? this.entityId.enable() : this.entityId.disable();
    this.isEditable('currencyId') ? this.currencyId.enable() : this.currencyId.disable();
    this.isEditable('leadSourceId') ? this.leadSourceId.enable() : this.leadSourceId.disable();
    this.isEditable('leadSourceNote') ? this.leadSourceNote.enable() : this.leadSourceNote.disable();
    this.isEditable('leadSourceOeId') ? this.leadSourceOeId.enable() : this.leadSourceOeId.disable();
  }

  checkProof() {
    if (!this.detail! || !this.detail!.leadProof) return;

    const proofData = this.detail!.leadProof;
    this.hasProofFile = true;
    this.proofFile = new File([], proofData.name, {
      type: 'application/octet-stream',
      lastModified: new Date().getTime(),
    });
  }

  isMKT(): boolean {
    return this.form.get('leadSourceType')?.value === 1;
  }

  isSales(): boolean {
    return this.form.get('leadSourceType')?.value === 2;
  }

  isComp(): boolean {
    return this.form.get('leadSourceType')?.value === 3;
  }

  onLeadSourceTypeChange(value: number, event: any) {
    const checked = event.checked;

    if (checked) {
      this.form.patchValue({ leadSourceType: value });
      this.mktChecked = value === 1;
      this.salesChecked = value === 2;
      this.compChecked = value === 3;
    } else {
      this.form.patchValue({ leadSourceType: null });
      if (value === 1) this.mktChecked = false;
      if (value === 2) this.salesChecked = false;
      if (value === 3) this.compChecked = false;
    }
  }

  loadSalesData() {
    this.staffService.getSales().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.sales = (res.data || []).map((item: any) => ({
          label: item.name,
          value: item.id,
        }));
      } else {
        this.toastService.responseError(res);
      }
    });
  }

  addContactGroup(): void {
    const newGroup = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      title: [''],
      phone: [''],
    });
    this.contact.push(newGroup);
  }

  removeContactGroup(index: number): void {
    this.contact.removeAt(index);
  }

  onSave() {
    this.submitted = true;
    if (!this.form.valid) {
      return;
    }
    if (!this.isLeadSourceValid() || !this.isLeadSourceNoteValid() || !this.isLeadSourceOeIdValid()) {
      return;
    }
    const formData = new FormData();
    const formValue = this.form.getRawValue();

    Object.keys(formValue).forEach((key) => {
      if (formValue[key] !== null && formValue[key] !== undefined) {
        if (key === 'onboardingDate') {
          formData.append(key, this.formatDate(formValue[key]));
        } else {
          formData.append(key, formValue[key]);
        }
      }
    });

    if (this.proofFile) {
      formData.append('proof', this.proofFile);
    }
    if (this.contact.length > 0) {
      const contacts = this.contact.value.map((contact: any) => ({
        Id: contact.id,
        Name: contact.name,
        Email: contact.email,
        Title: contact.title,
        PhoneNumber: contact.phone,
      }));
      formData.append('LeadContactsJson', JSON.stringify(contacts));
    }
    const service =
      this.item && this.item.id ? this.leadTrackingService.update(this.item.id, formData) : this.leadTrackingService.create(formData);

    service.subscribe({
      next: (response) => {
        if (response && response.succeeded) {
          if (this.item) {
            this.toastService.success('Lead is updated!');
            this.visibleChange.emit(false);
            this.reload.emit();
            return;
          }
          this.toastService.success('Lead is created!');
          const lead = response.data as LeadTrackingModel;
          this.leadId.setValue(lead.code);
          this.createdBy.setValue(lead.createdBy);
          this.shortName.setValue(lead.shortName);
          this.detail = lead;
          this.customActionList = [
            { ...ActBtnCreateLeadQuote, command: () => this.onApprove(this.isApproved) },
            { ...ActBtnCancel, command: () => this.onClose() },
          ];
          this.reload.emit();
        } else {
          this.toastService.responseError(response);
        }
      },
    });
  }

  onClose() {
    if (this._isChange()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
    } else {
      this.visibleChange.emit(false);
    }
  }

  private _isChange(): boolean {
    if (this.detail?.city !== this.stageCity.value) {
      return true;
    }
    if (this.detail?.companyName !== this.companyName.value) {
      return true;
    }
    if (this.detail?.companySizeId !== this.companySizeId.value) {
      return true;
    }
    if (this.detail?.country !== this.country.value) {
      return true;
    }
    if (this.detail?.currencyId !== this.currencyId.value) {
      return true;
    }
    if (this.detail?.emailDomain !== this.emailDomain.value) {
      return true;
    }
    if (this.detail?.entityId !== this.entityId.value) {
      return true;
    }
    if (this.detail?.handledById !== this.handledById.value) {
      return true;
    }
    if (this.detail?.industryId !== this.industryId.value) {
      return true;
    }
    if (this.detail?.leadCategory !== this.leadCategory.value) {
      return true;
    }
    if (this.detail?.leadProof?.name != this.proofFile?.name) {
      return true;
    }
    if (this.detail?.leadScore !== this.leadScore.value) {
      return true;
    }
    if (this.detail?.leadSourceId !== this.leadSourceId.value) {
      return true;
    }
    if (this.detail?.leadSourceNote !== this.leadSourceNote.value) {
      return true;
    }
    if (this.detail?.leadSourceOeId !== this.leadSourceOeId.value) {
      return true;
    }
    if (this.detail?.leadSourceType !== this.leadSourceType.value) {
      return true;
    }
    if (this.detail?.leadStageId !== this.leadStageId.value) {
      return true;
    }
    if (this.detail?.note !== this.note.value) {
      return true;
    }
    if (this.detail?.website !== this.website.value) {
      return true;
    }
    const detailContact = this.detail?.leadContacts.map((item: LeadContactModel) => {
      return {
        name: item.name,
        email: item.email,
        title: item.title,
        phone: item.phoneNumber,
      };
    });
    const formContact = (this.contact.value || [])
      .filter((item: any) => {
        return item.email || item.name || item.phone || item.title;
      })
      .map((item: any) => {
        return {
          name: item.name,
          email: item.email,
          title: item.title,
          phone: item.phone,
        };
      });
    if (!_.isEqual(formContact, detailContact)) {
      return true;
    }
    return false;
  }

  private formatDate(date: any): string {
    return DatetimeHelper.dateToDateStr(date) || '';
  }

  onApprove(isApproved: boolean): void {
    if (!this.item || !this.item.id) {
      return;
    }

    const id = this.item.id;
    this.leadTrackingService.approval(id, !isApproved).subscribe((response: ApiResponseModel) => {
      if (response && response.succeeded) {
        this.isApproved = !isApproved;
        this.updateActionList();
        this.checkControlEditable();
        this.toastService.success(!isApproved ? 'Lead is approved!' : 'Lead is unapproved!');
        this.reload.emit();
      } else {
        this.toastService.responseError(response);
      }
    });
  }

  onDownloadProof() {
    if (!this.detail?.leadProof) {
      return;
    }
    this.leadTrackingService.downloadProof(this.detail.leadProof.id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, this.detail!.leadProof.name);
    });
  }

  isLeadSourceValid() {
    if (this.isComp()) {
      return true;
    }
    return !!this.leadSourceId.value;
  }

  isLeadSourceNoteValid() {
    if (!this.isMKT() && !this.isComp()) {
      return true;
    }
    return !!this.leadSourceNote.value;
  }

  isLeadSourceOeIdValid() {
    if (!this.isSales()) {
      return true;
    }
    return !!this.leadSourceOeId.value;
  }

  isEditable(field: string) {
    if (!this.item) {
      return true;
    }
    if (!this.isApproved) {
      if (this.roles.includes(RoleEnum.ADMIN) || this.roles.includes(RoleEnum.MKT)) {
        return true;
      }
      if (this.roles.includes(RoleEnum.SALES) || this.roles.includes(RoleEnum.AM) || this.roles.includes(RoleEnum.BOM)) {
        return field !== 'onboardingDate';
      }
    }
    if (this.isApproved) {
      return (
        field !== 'onboardingDate' &&
        field !== 'industryId' &&
        field !== 'leadSourceType' &&
        field !== 'leadSourceId' &&
        field !== 'leadSourceNote' &&
        field !== 'leadSourceOeId'
      );
    }
    return false;
  }

  private _defaultValue(list: OptionModel[]) {
    if (list?.length > 0) {
      return list[0].value;
    }
    return null;
  }

  get contact() {
    return this.form.get('contact') as FormArray;
  }

  get leadId() {
    return this.form.get('leadId') as FormControl;
  }

  get createdBy() {
    return this.form.get('createdBy') as FormControl;
  }

  get createDate() {
    return this.form.get('createDate') as FormControl;
  }

  get shortName() {
    return this.form.get('shortName') as FormControl;
  }

  get companyName() {
    return this.form.get('companyName') as FormControl;
  }

  get leadCategory() {
    return this.form.get('leadCategory') as FormControl;
  }

  get onboardingDate() {
    return this.form.get('onboardingDate') as FormControl;
  }

  get handledById() {
    return this.form.get('handledById') as FormControl;
  }

  get country() {
    return this.form.get('country') as FormControl;
  }

  get stageCity() {
    return this.form.get('city') as FormControl;
  }

  get website() {
    return this.form.get('website') as FormControl;
  }

  get emailDomain() {
    return this.form.get('emailDomain') as FormControl;
  }

  get industryId() {
    return this.form.get('industryId') as FormControl;
  }

  get companySizeId() {
    return this.form.get('companySizeId') as FormControl;
  }

  get entityId() {
    return this.form.get('entityId') as FormControl;
  }

  get currencyId() {
    return this.form.get('currencyId') as FormControl;
  }

  get leadStageId() {
    return this.form.get('leadStageId') as FormControl;
  }

  get leadScore() {
    return this.form.get('leadScore') as FormControl;
  }

  get leadSourceType() {
    return this.form.get('leadSourceType') as FormControl;
  }

  get leadSourceId() {
    return this.form.get('leadSourceId') as FormControl;
  }

  get leadSourceNote() {
    return this.form.get('leadSourceNote') as FormControl;
  }

  get leadSourceOeId() {
    return this.form.get('leadSourceOeId') as FormControl;
  }

  get note() {
    return this.form.get('note') as FormControl;
  }
}
