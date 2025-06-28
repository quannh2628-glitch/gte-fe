import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { LeadTrackingService } from '@service/lead-tracking.service';
import { ToastService } from '@service/toast.service';
import { ShortNameType } from '../../config/short-name.type';

@Component({
  selector: 'app-short-name-form',
  templateUrl: './short-name-form.component.html',
})
export class ShortNameFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() id: string = '';
  @Input() shortNameType!: ShortNameType;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter();
  @Input() suggestedShortName: string = '';
  @Output() saveShortName = new EventEmitter<string>();
  mForm: FormGroup;
  submitted = false;
  dialogSize = DialogSize;
  actionList = [
    { ...ActBtnSave, command: () => this.onSave(), placeHolder: 'Save shortname & create client' },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  constructor(
    private leadTrackingService: LeadTrackingService,
    private toastService: ToastService,
    private fb: FormBuilder,
    private router: Router,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      shortName: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { suggestedShortName: item } = changes;
  }

  onSave(): void {
    const shortNameValue = this.shortName.value || this.suggestedShortName;

    if (!this.id) {
      return;
    }

    this.leadTrackingService.updateShortName(this.id, shortNameValue).subscribe((res: ApiResponseModel) => {
      if (res.succeeded && res.data === true) {
        this.navigateToCreateClient(this.id);
      } else {
        this.toastService.responseError(res);
      }
    });
  }

  onClose(): void {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
          return;
        }
      });
    } else {
      this.visibleChange.emit(false);
    }
  }

  isChanged(): boolean {
    return this.shortName.value && this.suggestedShortName !== this.shortName.value;
  }

  get shortName() {
    return this.mForm.get('shortName') as FormControl;
  }

  private navigateToCreateClient(id: string) {
    this.router.navigate([`/client/${id}`]);
  }
}
