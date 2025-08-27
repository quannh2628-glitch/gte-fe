import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ProjectTableModel } from '../../model/project-table.model';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  @Input() visible = false;
  @Input() item?: ProjectTableModel;
  @Input() leadId?: string;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  mForm!: FormGroup;
  submitted = false;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  selectedTab = 1;
  onClose() {
    this.visibleChange.emit(false);
    this.reload.emit();
  }

  onSave() {}

  onChangeTab($event: MouseEvent, number: number) {}
}
