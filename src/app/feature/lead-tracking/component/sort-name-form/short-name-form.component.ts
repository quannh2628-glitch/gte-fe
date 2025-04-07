import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { EntityService } from '@service/entity.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-short-name-form',
  templateUrl: './short-name-form.component.html'
})
export class ShortNameFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: any;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  mForm: FormGroup;
  submitted = false;
  detail?: any;

  constructor(
    private fb: FormBuilder,
  ) {
    this.mForm = this.fb.group({

    });
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  onClose() {

  }

  onSave() {

  }
}
