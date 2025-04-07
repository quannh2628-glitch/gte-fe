import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '@service/toast.service';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { Router } from '@angular/router';
import { ApiResponseModel } from '@model/base/api-response.model';

@Component({
  selector: 'app-short-name-form',
  templateUrl: './short-name-form.component.html'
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
    if (changes['suggestedShortName'] && this.suggestedShortName) {
      this.shortName.setValue(this.suggestedShortName);
    }
  }

  onSave(): void {
    const shortNameValue = this.shortName.value || this.suggestedShortName;

    // Kiểm tra nếu id không tồn tại
    if (!this.id) {
      this.toastService.error('ID của lead không hợp lệ');
      return;
    }

    // Gọi API updateShortName
    this.leadTrackingService.updateShortName(this.id, shortNameValue).subscribe({
      next: (res: ApiResponseModel) => {
        if (res.succeeded && res.data === true) {
          this.navigateToCreateClient(this.id);
        } else {
          this.toastService.error(res.message);
        }
        this.onClose();
      }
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
