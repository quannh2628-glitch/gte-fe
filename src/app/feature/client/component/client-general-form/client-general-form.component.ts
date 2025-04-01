import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { FormType } from '@enum/layout.type';
import { ClientModel } from '@model/client/client.model';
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
    private fb: FormBuilder,
    public clientDataService: ClientDataService,
  ) {
    this.mForm = this.fb.group({
      companyName: ['', [Validators.required]],
      shortName: [{ value: '', disabled: true }],
      id: [{ value: '', disabled: true }],
      website: ['', [Validators.required]],
      currency: ['', [Validators.required]],
      mainLocation: [''],
      mainTimezone: [''],
      entity: ['', [Validators.required]],
      onboardingDate: [''],
      industry: ['', [Validators.required]],
      status: [''],
      leadSource: [''],
      accountStage: [''],
      accountSize: ['', [Validators.required]],
      clientFacing1: ['', [Validators.required]],
      sales: [''],
      clientFacing2: [''],
      am: [''],
      clientFacing3: [''],
      pms: [''],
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
  }

  get companyName() {
    return this.mForm.get('companyName') as FormControl;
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

  get currency() {
    return this.mForm.get('currency') as FormControl;
  }

  get mainLocation() {
    return this.mForm.get('mainLocation') as FormControl;
  }

  get mainTimezone() {
    return this.mForm.get('mainTimezone') as FormControl;
  }

  get entity() {
    return this.mForm.get('entity') as FormControl;
  }

  get onboardingDate() {
    return this.mForm.get('onboardingDate') as FormControl;
  }

  get industry() {
    return this.mForm.get('industry') as FormControl;
  }

  get status() {
    return this.mForm.get('status') as FormControl;
  }

  get leadSource() {
    return this.mForm.get('leadSource') as FormControl;
  }

  get accountStage() {
    return this.mForm.get('accountStage') as FormControl;
  }

  get accountSize() {
    return this.mForm.get('accountSize') as FormControl;
  }

  get clientFacing1() {
    return this.mForm.get('clientFacing1') as FormControl;
  }

  get sales() {
    return this.mForm.get('sales') as FormControl;
  }

  get clientFacing2() {
    return this.mForm.get('clientFacing2') as FormControl;
  }

  get am() {
    return this.mForm.get('am') as FormControl;
  }

  get clientFacing3() {
    return this.mForm.get('clientFacing3') as FormControl;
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
