import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { FormType } from '@enum/layout.type';
import { ClientModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ClientDataService } from '../../service/client-data.service';

@Component({
  selector: 'app-client-general-form',
  templateUrl: './client-general-form.component.html',
  styleUrl: './client-general-form.component.scss',
})
export class ClientGeneralFormComponent {
  mForm: FormGroup;
  submitted = false;
  @Input() visible = false;
  @Input() item?: ClientModel;
  @Input() clientId?: string;
  @Input() formType  = FormType.Create;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  constructor(
    public clientDataService: ClientDataService,
    private fb: FormBuilder,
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
      status: [''],
      leadSource: [''],
      stage: [''],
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

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    if(this.formType === FormType.Create) {
      this.clientService.create(this.mForm.value).subscribe(() => {
        this.reload.emit();
        this.onClose();
      });
    }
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
    return this.mForm.get('pms') as FormControl;
  }

  get email() {
    return this.mForm.get('email') as FormControl;
  }

  get cfHistory() {
    return this.mForm.get('cfHistory') as FormControl;
  }
}
