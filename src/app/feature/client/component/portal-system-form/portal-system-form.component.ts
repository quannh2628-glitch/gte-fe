import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { EntityModel } from '@model/company-data/entity.model';

@Component({
  selector: 'app-portal-system-form',
  templateUrl: './portal-system-form.component.html',
  styleUrl: './portal-system-form.component.scss',
})
export class PortalSystemFormComponent {
  @Input() visible = false;
  @Input() item?: BusinessPortalSystemModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({
      name: ['', [Validators.required]],
      url: ['', [Validators.required]],
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      note: [''],
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}
