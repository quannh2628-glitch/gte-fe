import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { ClientTableModel } from '@model/client/client.model';

@Component({
  selector: 'app-client-business-form',
  templateUrl: './client-business-form.component.html',
  styleUrl: './client-business-form.component.scss',
})
export class ClientBusinessFormComponent {
  @Input() visible = false;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  @Input() item?: ClientTableModel;
  mForm: FormGroup;
  showBusinessLog = false;
  showBusinessKPI = false;
  showBusinessReport = false;
  showContactList = false;
  buttonType = ButtonType;
  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      overview: ['', [Validators.required]],
      businessIntelligence: ['', [Validators.required]],
      clientEmailDomain: ['', [Validators.required]],
      communicationNotes: ['', [Validators.required]],
      scopeOfWork: ['', [Validators.required]],
      clientHandOffProcess: ['', [Validators.required]],
      clientHandBackProcess: ['', [Validators.required]],
      testimonial: this.fb.array([]),
    });
    this.addTestimonial();
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

  addTestimonial() {
    this.testimonial.push(
      this.fb.group({
        name: [''],
        link: [''],
      }),
    );
  }

  get overview() {
    return this.mForm.get('overview') as FormControl;
  }

  get businessIntelligence() {
    return this.mForm.get('businessIntelligence') as FormControl;
  }

  get clientEmailDomain() {
    return this.mForm.get('clientEmailDomain') as FormControl;
  }

  get communicationNotes() {
    return this.mForm.get('communicationNotes') as FormControl;
  }

  get scopeOfWork() {
    return this.mForm.get('scopeOfWork') as FormControl;
  }

  get clientHandOffProcess() {
    return this.mForm.get('clientHandOffProcess') as FormControl;
  }

  get clientHandBackProcess() {
    return this.mForm.get('clientHandBackProcess') as FormControl;
  }

  get testimonial() {
    return this.mForm.get('testimonial') as FormArray;
  }

  onShowBusinessReport() {
    this.showBusinessReport = true;
  }

  onShowBusinessKPI() {
    this.showBusinessKPI = true;
  }

  onShowBusinessLog() {
    this.showBusinessLog = true;
  }

  onShowBusinessContactList() {
    this.showContactList = true;
  }

  onRemoveTestimonial(idx: number) {
    this.testimonial.removeAt(idx);
  }
}
