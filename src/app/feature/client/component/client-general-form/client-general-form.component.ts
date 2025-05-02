import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { FormType } from '@enum/layout.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientModel, ClientTableModel } from '@model/client/client.model';
import { LeadTrackingModel } from '@model/lead-tracking/lead-tracking.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ClientDataService } from '../../service/client-data.service';

@Component({
  selector: 'app-client-general-form',
  templateUrl: './client-general-form.component.html',
  styleUrl: './client-general-form.component.scss',
})
export class ClientGeneralFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Input() formType = FormType.Create;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  mForm: FormGroup;
  submitted = false;
  detail?: ClientModel;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;

  constructor(
    public clientDataService: ClientDataService,
    private fb: FormBuilder,
    private toastService: ToastService,
    private clientService: ClientService,
  ) {
    this.mForm = this.fb.group({
      clientName: ['', [Validators.required]],
      shortName: [{ value: '', disabled: true }],
      id: [{ value: '', disabled: true }],
      website: ['', [Validators.required]],
      currencyId: ['', [Validators.required]],
      country: [''],
      timeZone: [''],
      entityId: ['', [Validators.required]],
      onboardingDate: [''],
      industryId: ['', [Validators.required]],
      status: [{ value: '', disabled: true }, [Validators.required]],
      leadSource: [{ value: '', disabled: true }],
      stage: [{ value: '', disabled: true }],
      size: ['', [Validators.required]],
      facingStaff1: ['', [Validators.required]],
      sales: [''],
      facingStaff2: [''],
      am: [''],
      facingStaff3: [''],
      pMs: [''],
      email: ['', [Validators.required]],
      cfHistory: [{ value: '', disabled: true }],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { leadId, item } = changes;
    if (leadId && leadId.currentValue) {
      this.clientService.getLeadById(this.leadId!).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const lead = res.data as LeadTrackingModel;
          this.processLeadData(lead);
          return;
        }
        this.toastService.error(res.message);
      });
    }
    if (item && item.currentValue) {
      this.clientService.getClientById(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as ClientModel;
          this.processClientData();
          return;
        }
        this.toastService.error(res.message);
      });
    }
  }

  private processClientData() {
    this.clientName.setValue(this.detail!.clientName);
    this.mForm.controls['shortName'].setValue(this.detail!.shortName);
    this.mForm.controls['id'].setValue(this.detail!.code);
    this.website.setValue(this.detail!.website);
    this.currencyId.setValue(this.detail!.currencyId);
    this.country.setValue(this.detail!.country);
    this.timeZone.setValue(this.detail!.timezone);
    this.entityId.setValue(this.detail!.entityId);
    this.onboardingDate.setValue(DatetimeHelper.dateStrToDate(this.detail!.onboardingDate));
    this.industryId.setValue(this.detail!.industryId);
    this.status.setValue(this.detail!.status);
    this.leadSource.setValue(this.detail!.leadSource);
    this.stage.setValue(this.detail!.stage);
    this.size.setValue(this.detail!.size);
    this.facingStaff1.setValue(this.detail!.facingStaff1);
    this.facingStaff2.setValue(this.detail!.facingStaff2);
    this.facingStaff3.setValue(this.detail!.facingStaff3);
    this.sales.setValue(this.detail!.sales);
    this.am.setValue(this.detail!.am);
    this.pms.setValue(this.detail!.pMs);
    this.email.setValue(this.detail!.email);
    this.cfHistory.setValue(this.detail!.facingHistory);
  }

  private processLeadData(lead: LeadTrackingModel) {
    this.clientName.setValue(lead.companyName);
    this.mForm.controls['shortName'].setValue(lead.shortName);
    this.mForm.controls['id'].setValue(lead.code);
    this.website.setValue(lead.website);
    this.currencyId.setValue(lead.currencyId);
    this.country.setValue(lead.country);
    this.entityId.setValue(lead.entityId);
    this.onboardingDate.setValue(new Date());
    this.industryId.setValue(lead.industryId);
    this.leadSource.setValue(lead.leadSourceType);
    this.sales.setValue([lead.handledById]);
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    if (this.formType === FormType.Create) {
      this.clientService
        .create({
          leadId: this.leadId,
          ...this.mForm.value,
          onboardingDate: DatetimeHelper.dateToDateStr(this.onboardingDate.value),
          pMs: this.pms.value ? this.pms.value : [],
        })
        .subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Client created successfully');
            this.reload.emit();
            this.onClose();
            return;
          }
          this.toastService.error(res.message);
        });
      return;
    }
    this.clientService
      .update(this.detail!.id, {
        ...this.mForm.value,
        onboardingDate: DatetimeHelper.dateToDateStr(this.onboardingDate.value),
        pMs: this.pms.value ? this.pms.value : [],
      })
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success('Client updated successfully');
          this.reload.emit();
          this.onClose();
          return;
        }
        this.toastService.error(res.message);
      });
  }

  get clientName() {
    return this.mForm.get('clientName') as FormControl;
  }

  get shortName() {
    return this.mForm.get('shortName') as FormControl;
  }

  get id() {
    return this.mForm.get('id') as FormControl;
  }

  get website() {
    return this.mForm.get('website') as FormControl;
  }

  get currencyId() {
    return this.mForm.get('currencyId') as FormControl;
  }

  get country() {
    return this.mForm.get('country') as FormControl;
  }

  get timeZone() {
    return this.mForm.get('timeZone') as FormControl;
  }

  get entityId() {
    return this.mForm.get('entityId') as FormControl;
  }

  get onboardingDate() {
    return this.mForm.get('onboardingDate') as FormControl;
  }

  get industryId() {
    return this.mForm.get('industryId') as FormControl;
  }

  get status() {
    return this.mForm.get('status') as FormControl;
  }

  get leadSource() {
    return this.mForm.get('leadSource') as FormControl;
  }

  get stage() {
    return this.mForm.get('stage') as FormControl;
  }

  get size() {
    return this.mForm.get('size') as FormControl;
  }

  get facingStaff1() {
    return this.mForm.get('facingStaff1') as FormControl;
  }

  get sales() {
    return this.mForm.get('sales') as FormControl;
  }

  get facingStaff2() {
    return this.mForm.get('facingStaff2') as FormControl;
  }

  get am() {
    return this.mForm.get('am') as FormControl;
  }

  get facingStaff3() {
    return this.mForm.get('facingStaff3') as FormControl;
  }

  get pms() {
    return this.mForm.get('pMs') as FormControl;
  }

  get email() {
    return this.mForm.get('email') as FormControl;
  }

  get cfHistory() {
    return this.mForm.get('cfHistory') as FormControl;
  }
}
