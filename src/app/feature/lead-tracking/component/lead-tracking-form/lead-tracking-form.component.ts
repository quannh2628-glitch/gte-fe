import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { LocalStorageService } from '@service/local-storage.service';
import { StaffService } from '@service/staff.service';
import { UserModel } from '@model/base/user.model';
import { DropdownDataModel } from '../../../../model/lead-tracking/dropdown-data.model';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ToastModule } from 'primeng/toast';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { TableModule } from 'primeng/table';
import { FileUploadModule } from 'primeng/fileupload';
import { SharedModule } from '../../../../shared/shared.module';
import { HandlerModel, SalesModel } from '../../model/lead-tracking/handler.model';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';

@Component({
  selector: 'app-lead-tracking-form',
  templateUrl: './lead-tracking-form.component.html',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    InputTextModule,
    DropdownModule,
    ToastModule,
    SharedModule,
    CalendarModule,
    CheckboxModule,
    TableModule,
    FileUploadModule
  ],
  providers: [MessageService]
})
export class LeadTrackingFormComponent implements OnInit {
  @Input() visible = false;
  @Input() item: any;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();

  form: FormGroup;
  loading = false;
  submitted = false;
  currentDate = new Date().toLocaleDateString();
  currentUser?: UserModel;
  contacts: any[] = [];
  proofFile: File | null = null;
  handlers: HandlerModel[] = [];
  sales: SalesModel[] = [];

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
    currencies: []
  };

  // Thêm biến để theo dõi trạng thái checkbox
  mktChecked = false;
  salesChecked = false;
  compChecked = false;

  constructor(
    private fb: FormBuilder,
    private leadTrackingService: LeadTrackingService,
    private localStorageService: LocalStorageService,
    private staffService: StaffService,
    private messageService: MessageService,
    private toastService: ToastService,
  ) {
    this.form = this.fb.group({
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
      entityId: [null],
      currencyId: [null],
      leadStageId: [null],
      leadScore: [null],
      leadSourceType: [null],
      leadSourceId: [null],
      leadSourceNote: [''],
      leadSourceOeId: [''],
      note: [''],
      shortName: ['']
    });

    this.form.get('leadSourceType')?.valueChanges.subscribe(value => {
      this.form.patchValue({
        leadSourceId: null,
        leadSourceOeId: null
      });

      this.mktChecked = value === 1;
      this.salesChecked = value === 2;
      this.compChecked = value === 3;
    });
  }

  ngOnInit(): void {
    this.loadHandlersData();
    this.loadSalesData();
    this.loadDropdownData();
    this.currentUser = this.localStorageService.getUser();

    const initialSourceType = this.form.get('leadSourceType')?.value;
    this.mktChecked = initialSourceType === 1;
    this.salesChecked = initialSourceType === 2;
    this.compChecked = initialSourceType === 3;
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
    this.staffService.getListActiveSalesAm().subscribe({
      next: (res: any) => {
        if (res.succeeded) {
          this.handlers = (res.data || []).map((item: any) => ({
            label: item.name,
            value: item.id
          }));

          if (this.item?.handledById) {
            const selectedHandler = this.handlers.find((h: HandlerModel) => h.value === this.item.handledById);
            if (selectedHandler) {
              this.form.patchValue({
                handledById: selectedHandler.value
              });
            }
          }
        }else{
          this.toastService.error(res.message);
        }
      }
    });
  }

  loadSalesData() {
    this.staffService.getListActiveSales().subscribe({
      next: (res: any) => {
        if (res.succeeded) {
          this.sales = (res.data || []).map((item: any) => ({
            label: item.name,
            value: item.id
          }));

          if (this.item?.saleId) {
            const selectedSale = this.sales.find((h: SalesModel) => h.value === this.item.saleId);
            if (selectedSale) {
              this.form.patchValue({
                saleId: selectedSale.value
              });
            }
          }
        }else{
          this.toastService.error(res.message);
        }
      }
    });
  }

  loadDropdownData() {
    this.loading = true;
    this.leadTrackingService.getDropdownItems()
      .subscribe({
        next: (response) => {
          if (response.succeeded) {
            this.dropdownData = response.data;
          }else{
            this.toastService.error(response.message);
          }
          this.loading = false;
        }
      });
  }

  addContact() {
    this.contacts.push({
      name: '',
      title: '',
      email: '',
      phone: '',
      mailboxDate: null,
      syncDate: null
    });
  }

  removeContact(index: number) {
    this.contacts.splice(index, 1);
  }

  onProofSelect(event: any) {
    if (event.files && event.files.length > 0) {
      this.proofFile = event.files[0];
    }
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.valid) {
      this.loading = true;

      const formData = new FormData();
      const formValue = this.form.value;

      Object.keys(formValue).forEach(key => {
        if (formValue[key] !== null && formValue[key] !== undefined) {
          if (key === 'onboardingDate') {
            formData.append(key, this.formatDate(formValue[key]));
          } else {
            formData.append(key, formValue[key]);
          }
        }
      });

      const formattedContacts = this.contacts.map(contact => ({
        ...contact,
        mailboxDate: this.formatDate(contact.mailboxDate),
        syncDate: this.formatDate(contact.syncDate)
      }));

      formData.append('leadContactsJson', JSON.stringify(formattedContacts));
      if (this.proofFile) {
        formData.append('proof', this.proofFile);
      }

      const service = this.item ?
        this.leadTrackingService.update(this.item.id, formData) :
        this.leadTrackingService.create(formData);

      service.subscribe({
        next: (response) => {
          if (response.succeeded) {
            this.messageService.add({
              severity: 'success',
              summary: 'Thành công',
              detail: this.item ? 'Cập nhật lead thành công' : 'Thêm lead mới thành công'
            });
            this.onCancel();
            this.reload.emit();
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Lỗi',
              detail: response.message || 'Có lỗi xảy ra'
            });
          }
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Lỗi',
            detail: error.message || 'Có lỗi xảy ra'
          });
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  onCancel() {
    this.visible = false;
    this.visibleChange.emit(false);
    this.form.reset();
    this.contacts = [];
    this.proofFile = null;
    this.submitted = false;
  }

  private formatDate(date: any): string {
    return DatetimeHelper.dateToDateStr(date) || '';
  }
}
