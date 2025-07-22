import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ResourceRequestTableModel } from '../../model/resource-request.model';

@Component({
  selector: 'app-request-form',
  templateUrl: './request-form.component.html',
  styleUrl: './request-form.component.scss',
})
export class RequestFormComponent {
  @Input() visible = false;
  @Input() item?: ResourceRequestTableModel;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();

  dialogSize = DialogSize;
  buttonType = ButtonType;
  actionList = [
    { ...ActBtnSave, label: 'Submit', command: () => this.onSave() },
    { ...ActBtnSave, label: 'Save', type: ButtonType.OutlinePrimary, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  dropdown: any = {};
  mForm: FormGroup;
  selectedTab = 0;

  constructor(private fb: FormBuilder) {
    this.mForm = this.fb.group({
      requestId: [''],
      dateOfRequest: [''],
      createdBy: [''],
      requestType: [''],
      deadline: [''],
      projectStatus: [''],
      sourceLanguage: [''],
      targetLanguage: [''],
      domain: [''],
      priceList: this.fb.array([]),
      dailyVolume: [''],
      totalVolume: [''],
      catTools: [''],
      otherTools: [''],
      notes: [''],
    });
    (this.mForm.get('priceList') as FormArray)?.push(
      this.fb.group({
        service: [''],
        noOfResources: [''],
        currency: [''],
        rateUnit: [''],
        preferred: [''],
        max: [''],
      }),
    );
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

  onSubmit() {}

  addPrice(idx: number) {}

  removePrice(i: number) {}

  get requestId() {
    return this.mForm.get('requestId') as FormControl;
  }

  get dateOfRequest() {
    return this.mForm.get('dateOfRequest') as FormControl;
  }

  get createdBy() {
    return this.mForm.get('createdBy') as FormControl;
  }

  get requestType() {
    return this.mForm.get('requestType') as FormControl;
  }

  get deadline() {
    return this.mForm.get('deadline') as FormControl;
  }

  get projectStatus() {
    return this.mForm.get('projectStatus') as FormControl;
  }

  get sourceLanguage() {
    return this.mForm.get('sourceLanguage') as FormControl;
  }

  get targetLanguage() {
    return this.mForm.get('targetLanguage') as FormControl;
  }

  get domain() {
    return this.mForm.get('domain') as FormControl;
  }

  get priceList() {
    return this.mForm.get('priceList') as FormArray;
  }

  get dailyVolume() {
    return this.mForm.get('dailyVolume') as FormControl;
  }

  get totalVolume() {
    return this.mForm.get('totalVolume') as FormControl;
  }

  get catTools() {
    return this.mForm.get('catTools') as FormControl;
  }

  get otherTools() {
    return this.mForm.get('otherTools') as FormControl;
  }

  get notes() {
    return this.mForm.get('notes') as FormControl;
  }
}
