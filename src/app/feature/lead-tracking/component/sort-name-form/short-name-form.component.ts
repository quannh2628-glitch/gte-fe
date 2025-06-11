import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '@service/toast.service';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { Router } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';

@Component({
  selector: 'app-short-name-form',
  templateUrl: './short-name-form.component.html',
})
export class ShortNameFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() id: string = '';
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  @Input() suggestedShortName: string = '';
  @Output() saveShortName = new EventEmitter<string>();
  mForm: FormGroup;
  submitted = false;

  constructor(
    private leadTrackingService: LeadTrackingService,
    private toastService: ToastService,
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.mForm = this.fb.group({
      shortName: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { suggestedShortName: item } = changes;
    if (item && item.currentValue) {
      this.shortName.setValue(item.currentValue);
    }
  }

  onSave(): void {
    const shortNameValue = this.shortName.value || this.suggestedShortName;

    if (!this.id) {
      return;
    }

    this.leadTrackingService.updateShortName(this.id, shortNameValue).subscribe({
      next: (res: ApiResponseModel) => {
        if (res.succeeded && res.data === true) {
          this.navigateToCreateClient(this.id);
        } else {
          this.toastService.responseError(res);
        }
        this.onClose();
      },
    });
  }

  onClose(): void {
    this.visible = false;
    this.visibleChange.emit(false);
    this.mForm.reset();
  }

  get shortName() {
    return this.mForm.get('shortName') as FormControl;
  }

  private navigateToCreateClient(id: string) {
    this.router.navigate([`/client/${id}`]);
  }
}
