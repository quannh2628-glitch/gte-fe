import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel } from '@model/base/action-button.model';
import { UserModel } from '@model/base/user.model';
import { AppState } from '../../../../shared/state/app.state';
import { SupplierTableModel } from '../../model/supplier-table.model';

@Component({
  selector: 'app-manage-feedback',
  templateUrl: './manage-feedback.component.html',
  styleUrl: './manage-feedback.component.scss',
})
export class ManageFeedbackComponent implements OnInit {
  @Input() visible = false;
  @Input() item?: SupplierTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() reload = new EventEmitter();
  @Output() changed = new EventEmitter();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  actionList = [{ ...ActBtnCancel, command: () => this.onClose() }];
  user?: UserModel;
  roles: string[] = [];

  mForm: FormGroup;

  constructor(
    private appState: AppState,
    private fb: FormBuilder,
  ) {
    this.user = this.appState.profile()!;
    this.roles = this.user?.roles || [];
    this.mForm = this.fb.group({
      feedbacks: this.fb.array([]),
    });
  }

  ngOnInit(): void {
    this.feedbacks.push(
      this.fb.group({
        vm: [''],
        dateCreated: [new Date()],
        sourceLanguageId: [''],
        targetLanguageId: [''],
        domainId: [''],
        content: [''],
      }),
    );
  }

  onSave() {}

  onClose() {
    this.visibleChange.emit(false);
  }

  get feedbacks() {
    return this.mForm.get('feedbacks') as FormArray;
  }
}
