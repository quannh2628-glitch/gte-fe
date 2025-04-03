import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormType } from '@enum/layout.type';
import { ClientTableModel } from '@model/client/client.model';

@Component({
  selector: 'app-client-production-form',
  templateUrl: './client-production-form.component.html',
  styleUrl: './client-production-form.component.scss',
})
export class ClientProductionFormComponent {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Input() formType = FormType.Create;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  mForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({
      overview: ['', [Validators.required]],
      scopeOfWork: ['', [Validators.required]],
      clientHandOffProcess: ['', [Validators.required]],
      clientHandBackProcess: ['', [Validators.required]],
      reference: [''],
      linguistic: [''],
      technicalSupport: [''],
      otherNote: [''],
    });
  }

  get overview() {
    return this.mForm.get('overview');
  }

  get scopeOfWork() {
    return this.mForm.get('scopeOfWork');
  }

  get clientHandOffProcess() {
    return this.mForm.get('clientHandOffProcess');
  }

  get clientHandBackProcess() {
    return this.mForm.get('clientHandBackProcess');
  }

  get reference() {
    return this.mForm.get('reference');
  }

  get linguistic() {
    return this.mForm.get('linguistic');
  }

  get technicalSupport() {
    return this.mForm.get('technicalSupport');
  }

  get otherNote() {
    return this.mForm.get('otherNote');
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
