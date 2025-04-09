import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { ActBtnApprove, ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { UserModel } from '@model/base/user.model';
import { DropdownDataModel } from '@model/lead-tracking/dropdown-data.model';
import { HandlerModel, SalesModel } from '@model/lead-tracking/handler.model';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { LocalStorageService } from '@service/local-storage.service';
import { StaffService } from '@service/staff.service';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';

@Component({
  selector: 'app-lead-tracking-form',
  templateUrl: './lead-tracking-form.component.html',
  styleUrls: ['./lead-tracking-form.component.scss'],
})
export class LeadTrackingFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item: any;
  @Input() customActionList: ActionButtonModel[] = [];

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  @ViewChild('fileInput') fileInput!: ElementRef;

  isApproved: boolean = false;
  contactGroups: FormGroup[] = [];

  form: FormGroup;
  loading = false;
  submitted = false;
  currentUser?: UserModel;
  contacts: any[] = [];
  proofFile: File | null = null;
  handlers: HandlerModel[] = [];
  sales: SalesModel[] = [];
  hasProofFile: boolean = false;
  buttonType = ButtonType;
  dropdownData: DropdownDataModel = {
    companySizes: [],
    entities: [],
    leadCategories: [],
    leadSources: [],
    leadSourcesMKT: [],
    leadSourcesSale: [],
    leadStages: [],
    leadScores: [],
    countries: [],
    industries: [],
    currencies: [],
  };

  mktChecked = false;
  salesChecked = false;
  compChecked = false;
  showContactList: any;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['item'] && changes['item'].currentValue) {
      this.loadLeadDetail(changes['item'].currentValue.id);
    }
  }

  ngOnInit(): void {
    this.addContactGroup();
    this.loadHandlersData();
    this.loadSalesData();
    this.loadDropdownData();
    this.currentUser = this.localStorageService.getUser();

    const initialSourceType = this.form.get('leadSourceType')?.value;
    this.mktChecked = initialSourceType === 1;
    this.salesChecked = initialSourceType === 2;
    this.compChecked = initialSourceType === 3;
    this.updateActionList();
  }

  updateActionList(): void {
    const isUpdateMode = this.item && this.item.id;

    if (isUpdateMode) {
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
    private staffService: StaffService,
    private toastService: ToastService,
  ) {
    this.form = this.fb.group({
      leadId: [{ value: '', disabled: true }],
      createdBy: [{ value: this.currentUser?.userName, disabled: true }],
      createDate: [{ value: DatetimeHelper.dateToDateStr(new Date()), disabled: true }],
      shortName: [{ value: '', disabled: true }],
      companyName: ['', Validators.required],
      leadCategory: [null, Validators.required],
      onboardingDate: [new Date(), Validators.required],
      handledById: ['', Validators.required],
      country: [null, Validators.required],
      city: [''],
      website: ['', Validators.required],
      emailDomain: ['', Validators.required],
      industryId: [null, Validators.required],
      companySizeId: [null, Validators.required],
      entityId: [null, Validators.required],
      currencyId: [null, Validators.required],
      leadStageId: [null, Validators.required],
      leadScore: [null, Validators.required],
      leadSourceType: [null],
      leadSourceId: [null],
      leadSourceNote: [''],
      leadSourceOeId: [''],
      note: [''],
      contactPerson: ['', Validators.required],
      contactEmail: ['', Validators.required],
      contactTitle: ['', Validators.required],
      contactPhone: ['', Validators.required],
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

    this.loading = true;
    this.leadTrackingService.get(id).subscribe({
      next: (response: any) => {
        if (response && response.succeeded) {
          const leadData = response.data;

          if (leadData) {
            if (!leadData.leadId) {
              leadData.leadId = id;
            }
            this.fillFormData(leadData);
            this.loadContacts(id);
            this.checkProof(leadData);
            this.updateActionList();
          }
        } else {
          this.toastService.error(response.message);
        }
        this.loading = false;
      },
    });
  }

  fillFormData(leadData: any) {
    if (!leadData) return;

    this.isApproved = leadData.isApproved;
    this.form.patchValue({
      companyName: leadData.companyName || '',
      leadCategory: leadData.leadCategory || null,
      onboardingDate: leadData.onboardingDate ? new Date(leadData.onboardingDate) : new Date(),
      handledById: leadData.handledById || '',
      country: leadData.country || null,
      city: leadData.city || '',
      website: leadData.website || '',
      emailDomain: leadData.emailDomain || '',
      industryId: leadData.industryId || null,
      companySizeId: leadData.companySizeId || null,
      entityId: leadData.entityId || null,
      currencyId: leadData.currencyId || null,
      leadStageId: leadData.leadStageId || null,
      leadScore: leadData.leadScore || null,
      leadSourceType: leadData.leadSourceType || null,
      leadSourceId: leadData.leadSourceId || null,
      leadSourceNote: leadData.leadSourceNote || '',
      leadSourceOeId: leadData.leadSourceOeId || '',
      note: leadData.note || '',
      shortName: leadData.shortName || '',
      leadId: leadData.id || leadData.leadId || '',
      // Contact Person
      contactPerson: leadData.contactPerson || '',
      contactEmail: leadData.contactEmail || '',
      contactTitle: leadData.contactTitle || '',
      contactPhone: leadData.contactPhone || '',
    });

    if (leadData.contacts && leadData.contacts.length > 0) {
      this.contacts = leadData.contacts.map((contact: any) => ({
        ...contact,
        mailboxDate: contact.mailboxDate ? new Date(contact.mailboxDate) : null,
        syncDate: contact.syncDate ? new Date(contact.syncDate) : null,
      }));

      const mainContact = leadData.contacts[0];
      if (mainContact) {
        this.form.patchValue({
          contactPerson: mainContact.name || leadData.contactPerson || '',
          contactEmail: mainContact.email || leadData.contactEmail || '',
          contactTitle: mainContact.title || leadData.contactTitle || '',
          contactPhone: mainContact.phone || leadData.contactPhone || '',
        });
      }
    }

    this.mktChecked = leadData.leadSourceType === 1;
    this.salesChecked = leadData.leadSourceType === 2;
    this.compChecked = leadData.leadSourceType === 3;
  }

  loadContacts(leadId: string) {}

  checkProof(leadData: any) {
    if (!leadData || !leadData.leadProof) return;

    const proofData = leadData.leadProof;
    this.hasProofFile = true;

    this.proofFile = new File([], proofData.name, {
      type: 'application/octet-stream',
      lastModified: new Date().getTime(),
    });

    const fileInput = document.querySelector('.file-upload') as HTMLElement;
    if (fileInput) {
      const fileNameElement = fileInput.querySelector('.file-success');
      if (fileNameElement) {
        fileNameElement.textContent = proofData.name;
      }
    }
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

  loadHandlersData() {
    this.staffService.getSaleAM().subscribe({
      next: (res: any) => {
        if (res.succeeded) {
          this.handlers = (res.data || []).map((item: any) => ({
            label: item.name,
            value: item.id,
          }));

          if (this.item?.handledById) {
            const selectedHandler = this.handlers.find((h: HandlerModel) => h.value === this.item.handledById);
            if (selectedHandler) {
              this.form.patchValue({
                handledById: selectedHandler.value,
              });
            }
          }
        } else {
          this.toastService.error(res.message);
        }
      },
    });
  }

  loadSalesData() {
    this.staffService.getSales().subscribe({
      next: (res: any) => {
        if (res.succeeded) {
          this.sales = (res.data || []).map((item: any) => ({
            label: item.name,
            value: item.id,
          }));

          if (this.item?.saleId) {
            const selectedSale = this.sales.find((h: SalesModel) => h.value === this.item.saleId);
            if (selectedSale) {
              this.form.patchValue({
                saleId: selectedSale.value,
              });
            }
          }
        } else {
          this.toastService.error(res.message);
        }
      },
    });
  }

  loadDropdownData() {
    this.loading = true;
    this.leadTrackingService.getDropdownItems().subscribe({
      next: (response) => {
        if (response.succeeded) {
          this.dropdownData = response.data;
        } else {
          this.toastService.error(response.message);
        }
        this.loading = false;
      },
    });
  }

  addContactGroup(): void {
    const newGroup = this.fb.group({
      contactPerson: ['', Validators.required],
      contactEmail: [''],
      contactTitle: [''],
      contactPhone: [''],
    });
    this.contactGroups.push(newGroup);
  }

  removeContactGroup(index: number): void {
    if (this.contactGroups.length > 1) {
      this.contactGroups.splice(index, 1);
    }
  }

  onProofSelect(event: any) {
    this.fileInput.nativeElement.click();
    if (event.files && event.files.length > 0) {
      this.proofFile = event.files[0];
    }
  }

  onSave() {
    this.submitted = true;
    if (this.form.valid) {
      this.loading = true;

      const formData = new FormData();
      const formValue = this.form.value;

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

      const service =
        this.item && this.item.id ? this.leadTrackingService.update(this.item.id, formData) : this.leadTrackingService.create(formData);

      service.subscribe({
        next: (response) => {
          if (response && response.succeeded) {
            this.toastService.success(this.item ? 'Updated successfully' : 'Created successfully');
            this.onClose();
            this.reload.emit();
          } else {
            this.toastService.error(response.messages);
          }
          this.loading = false;
        },
      });
    }
  }

  onClose() {
    this.visible = false;
    this.visibleChange.emit(false);
    this.form.reset({
      onboardingDate: new Date(),
    });
    this.contacts = [];
    this.proofFile = null;
    this.submitted = false;
    this.hasProofFile = false;
    this.mktChecked = false;
    this.salesChecked = false;
    this.compChecked = false;

    this.form.patchValue({
      leadSourceType: null,
    });
  }

  private formatDate(date: any): string {
    return DatetimeHelper.dateToDateStr(date) || '';
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      this.proofFile = file;
      this.hasProofFile = true;
    }
  }

  onApprove(isApproved: boolean): void {
    if (!this.item || !this.item.id) {
      return;
    }

    const id = this.item.id;
    this.loading = true;
    this.leadTrackingService.approval(id, !isApproved).subscribe({
      next: (response) => {
        if (response && response.succeeded) {
          this.isApproved = !isApproved;
          this.updateActionList();
          this.toastService.success(!isApproved ? 'Approve successfully' : 'Unapprove successfully');
          this.reload.emit();
        } else {
          this.toastService.error(response.message);
        }
        this.loading = false;
      },
    });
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

  get contactPerson() {
    return this.form.get('contactPerson') as FormControl;
  }

  get contactEmail() {
    return this.form.get('contactEmail') as FormControl;
  }

  get contactTitle() {
    return this.form.get('contactTitle') as FormControl;
  }

  get contactPhone() {
    return this.form.get('contactPhone') as FormControl;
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
