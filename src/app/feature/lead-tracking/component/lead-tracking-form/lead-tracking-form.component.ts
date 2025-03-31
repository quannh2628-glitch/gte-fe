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
import { HandlerModel } from '../../model/lead-tracking/handler.model';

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

  dropdownData: DropdownDataModel = {
    companySizes: [],
    entities: [],
    leadCategories: [],
    leadSources: [],
    leadStages: [],
    leadScores: [],
    countries: [],
    industries: [],
    currencies: []
  };

  constructor(
    private fb: FormBuilder,
    private leadTrackingService: LeadTrackingService,
    private localStorageService: LocalStorageService,
    private staffService: StaffService,
    private messageService: MessageService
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
      leadSourceType: [1],
      leadSourceId: [null],
      leadSourceNote: [''],
      leadSourceOeId: [''],
      note: [''],
      shortName: ['']
    });
  }

  ngOnInit(): void {
    this.loadHandlersData();
    this.loadDropdownData();
    this.currentUser = this.localStorageService.getUser();
  }

  ngOnChanges(): void {
    if (this.item) {
      this.form.patchValue(this.item);
      if (this.item.contacts) {
        this.contacts = JSON.parse(this.item.contacts);
      }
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
          console.log("Dữ liệu handlers từ API:", JSON.stringify(res.data, null, 2));
          console.log("Handlers sau khi map:", JSON.stringify(this.handlers, null, 2));

          // Nếu đang edit và có handledById, set giá trị cho dropdown
          if (this.item?.handledById) {
            const selectedHandler = this.handlers.find((h: HandlerModel) => h.value === this.item.handledById);
            if (selectedHandler) {
              this.form.patchValue({
                handledById: selectedHandler.value
              });
            }
          }
        }
      },
      error: (error) => {
        console.error("Lỗi khi load handlers:", error);
        this.messageService.add({
          severity: 'error',
          summary: 'Lỗi',
          detail: 'Không thể tải danh sách handlers'
        });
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
          }
          this.loading = false;
        },
        error: (error) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Lỗi',
            detail: error.message || 'Có lỗi xảy ra khi tải dữ liệu'
          });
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

      // Append form fields
      Object.keys(formValue).forEach(key => {
        if (formValue[key] !== null && formValue[key] !== undefined) {
          if (key === 'onboardingDate') {
            formData.append(key, formValue[key].toISOString());
          } else {
            formData.append(key, formValue[key]);
          }
        }
      });

      // Append contacts
      formData.append('leadContactsJson', JSON.stringify(this.contacts));

      // Append proof file if exists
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
}
