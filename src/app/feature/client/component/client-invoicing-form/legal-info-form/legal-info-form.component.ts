import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BusinessPortalSystemModel } from '@model/client/business-portal-system.model';
import { SharedModule } from '../../../../../shared/shared.module';

@Component({
  selector: 'app-legal-info-form',
  templateUrl: './legal-info-form.component.html',
  styleUrl: './legal-info-form.component.scss',
})
export class LegalInfoFormComponent {
  @Input() visible = false;
  @Input() item?: BusinessPortalSystemModel;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  constructor(private fb: FormBuilder) {
    this.mForm = fb.group({

    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {

  }
}
