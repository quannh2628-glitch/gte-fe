import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { FileSelectEvent } from 'primeng/fileupload';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { AppState } from '../../../../shared/state/app.state';
import { QuickSupplierModel } from '../../../supplier/model/quick-supplier.model';
import { QuickSearchModel, ResourceRequestTableModel } from '../../model/resource-request.model';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { ResourceRequestService } from '../../service/resource-request.service';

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
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  mForm: FormGroup;
  submitted = false;
  selectedQuickItem: any;
  quickSearchList: QuickSearchModel[] = [];
  selectedTab = 0;
  user: UserModel;
  isQuickSearching = false;
  uploadingFiles: any[] = [];
  deadlineDate: Date = DatetimeHelper.firstOfDay(new Date());

  constructor(
    private fb: FormBuilder,
    private appState: AppState,
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
    public dropdown: CreateDropdownService,
  ) {
    this.user = this.appState.profile()!;
    this.mForm = this.fb.group({
      requestId: [{ value: '', disabled: true }],
      dateOfRequest: [{ value: new Date(), disabled: true }],
      timezoneOfReq: [{ value: CommonHelper.defaultValue(dropdown.timeZones), disabled: true }],
      createdBy: [{ value: this.user.engName, disabled: true }],
      requestType: ['', [Validators.required]],
      deadline: [this.deadlineDate, [Validators.required]],
      deadlineTimezone: ['', [Validators.required]],
      leadScore: [{ value: '', disabled: true }],
      projectStatus: ['', [Validators.required]],
      sourceLanguage: ['', [Validators.required]],
      targetLanguage: ['', [Validators.required]],
      domainIds: [[], [Validators.required]],
      priceList: this.fb.array([]),
      dailyVolume: [''],
      totalVolume: [''],
      catTools: [[]],
      otherTools: [''],
      otherNotes: [''],
    });
    (this.mForm.get('priceList') as FormArray)?.push(
      this.fb.group({
        taskTypeId: ['', [Validators.required]],
        numberOfResource: ['', [Validators.required]],
        currencyId: [''],
        rateUnit: [''],
        preferredBuyingRate: [''],
        maximumBuyingRate: [''],
      }),
    );
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const body = this.getBody(false);
    this.resourceRequestService.create(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Save successfully');
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSubmit() {}

  getBody(isSubmit: boolean) {
    const priceList = this.priceList.getRawValue().map((i: any) => ({
      ...i,
    }));
    return {
      ...this.mForm.value,
      deadline: DatetimeHelper.datetimeToStr(this.mForm.value.deadline),
      resourceRequestServices: priceList,
      isSubmit,
      clientOrLeadId: (this.selectedQuickItem as QuickSearchModel)!.id,
      leadScore: (this.selectedQuickItem as QuickSearchModel)!.leadScore,
    };
  }

  addPrice(idx: number) {
    this.priceList.insert(
      idx + 1,
      this.fb.group({
        taskTypeId: ['', [Validators.required]],
        numberOfResource: ['', [Validators.required]],
        currencyId: [''],
        rateUnit: [''],
        preferredBuyingRate: [''],
        maximumBuyingRate: [''],
      }),
    );
  }

  removePrice(i: number) {
    this.priceList.removeAt(i);
  }

  onSearch(event: AutoCompleteCompleteEvent) {
    this.resourceRequestService.quickSearch(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.isQuickSearching = true;
        this.quickSearchList = (res.data || []) as QuickSearchModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSelectFile(event: FileSelectEvent) {
    this.uploadingFiles = event.currentFiles;
  }

  onRemoveFile(idx: number) {
    this.uploadingFiles.splice(idx, 1);
  }

  onSetQuickSearchItem(event: any) {
    console.log(event);
    this.selectedQuickItem = event;
    if (typeof this.selectedQuickItem == 'string') {
      return;
    }
    this.leadScore.setValue(event.leadScore == -1 || !event.leadScore ? 'None' : event.leadScore);
  }

  get requestId() {
    return this.mForm.get('requestId') as FormControl;
  }

  get dateOfRequest() {
    return this.mForm.get('dateOfRequest') as FormControl;
  }

  get timezoneOfReq() {
    return this.mForm.get('timezoneOfReq') as FormControl;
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

  get deadlineTimezone() {
    return this.mForm.get('deadlineTimezone') as FormControl;
  }

  get leadScore() {
    return this.mForm.get('leadScore') as FormControl;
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

  get domainIds() {
    return this.mForm.get('domainIds') as FormControl;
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

  get otherNotes() {
    return this.mForm.get('otherNotes') as FormControl;
  }
}
