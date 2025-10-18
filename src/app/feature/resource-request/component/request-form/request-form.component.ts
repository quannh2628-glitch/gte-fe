import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.enum';
import { RoleEnum } from '@enum/permission.enum';
import { ActBtnCancel, ActBtnSave } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { FileModel } from '@model/file.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { FileService } from '@service/file.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { ObjectHelper } from '../../../../shared/helper/object.helper';
import { AppState } from '../../../../shared/state/app.state';
import { StatusCompleted, StatusConfirmationPending } from '../../config/resource-request.config';
import {
  QuickSearchModel,
  ResourceRequestItemModel,
  ResourceRequestServiceModel,
  ResourceRequestTableModel,
} from '../../model/resource-request.model';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { ResourceRequestService } from '../../service/resource-request.service';

@Component({
  selector: 'app-request-form',
  templateUrl: './request-form.component.html',
  styleUrl: './request-form.component.scss',
})
export class RequestFormComponent implements OnChanges {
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
  uploadingFiles: File[] = [];
  uploadFileModels: FileModel[] = [];
  deadlineDate: Date = DatetimeHelper.firstOfDay(new Date());
  detail?: ResourceRequestItemModel;

  constructor(
    private fb: FormBuilder,
    private appState: AppState,
    private resourceRequestService: ResourceRequestService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private fileService: FileService,
    public dropdown: CreateDropdownService,
    private cdr: ChangeDetectorRef,
  ) {
    this.user = this.appState.profile()!;
    this.mForm = this.fb.group({
      requestId: [{ value: '', disabled: true }],
      dateOfRequest: [{ value: new Date(), disabled: true }],
      timezoneOfReq: [{ value: DatetimeHelper.currentWindowTz(), disabled: true }],
      createdBy: [{ value: this.user.engName, disabled: true }],
      requestType: ['', [Validators.required]],
      deadline: [this.deadlineDate, [Validators.required]],
      deadlineTimezone: [DatetimeHelper.currentWindowTz(), [Validators.required]],
      leadScore: [{ value: '', disabled: true }],
      projectStatus: [null, [Validators.required]],
      sourceLanguage: [null, [Validators.required]],
      targetLanguage: [null, [Validators.required]],
      domainIds: [[], [Validators.required]],
      priceList: this.fb.array([]),
      dailyVolume: [''],
      totalVolume: [''],
      catTools: [[]],
      otherTools: [''],
      otherNotes: [''],
    });
    (this.mForm.get('priceList') as FormArray)?.push(this.resourceRequestServiceForm());
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.resourceRequestService.getById(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as ResourceRequestItemModel;
          this.bindFormData();
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  bindFormData() {
    this.requestId.setValue(this.detail?.requestID);
    this.dateOfRequest.setValue(this.detail?.dateOfRequest);
    // this.timezoneOfReq.setValue(this.detail?.);
    this.createdBy.setValue(this.detail?.createdBy);
    this.requestType.setValue(this.detail?.requestType);
    this.deadline.setValue(this.detail?.deadline);
    this.deadlineTimezone.setValue(this.detail?.deadlineTimezone);
    this.leadScore.setValue(this.detail?.leadScore);
    this.leadScore.setValue(this.detail?.leadScore);
    this.projectStatus.setValue(this.detail?.projectStatus);
    this.sourceLanguage.setValue(this.detail?.sourceLanguage);
    this.targetLanguage.setValue(this.detail?.targetLanguage);
    this.domainIds.setValue(this.detail?.domainIds);
    this.dailyVolume.setValue(this.detail?.dailyVolume);
    this.totalVolume.setValue(this.detail?.totalVolume);
    this.catTools.setValue(this.detail?.catToolIds);
    this.otherTools.setValue(this.detail?.otherTools);
    this.otherNotes.setValue(this.detail?.otherNotes);
    this.selectedQuickItem = {
      id: this.detail?.clientOrLeadId,
      fullName: this.detail?.leadOrClientFullName,
      leadScore: this.detail?.leadScore,
    };
    this.priceList.clear();
    if (!this.detail?.resourceRequestServices || this.detail?.resourceRequestServices.length === 0) {
      this.priceList.push(this.resourceRequestServiceForm());
    } else {
      this.detail?.resourceRequestServices.forEach((item) => {
        this.priceList.push(this.resourceRequestServiceForm(item));
      });
    }
    if (this.detail?.resourceRequestUploadFiles) {
      this.detail.resourceRequestUploadFiles.forEach((file: FileModel) => {
        this.uploadFileModels = [...this.uploadFileModels, file];
        this.uploadingFiles = [
          ...this.uploadingFiles,
          new File([], file.name, {
            type: 'application/octet-stream',
          }),
        ];
      });
    }
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.reload.emit();
          this.visibleChange.emit(false);
          return;
        }
      });
      return;
    }
    this.reload.emit();
    this.visibleChange.emit(false);
  }

  onSave() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    this.saveOrSubmit(false);
  }

  isChanged() {
    if (!this.item) {
      const priceList = this.priceList.getRawValue();
      const priceListEmpty = !priceList.every((item) => ObjectHelper.isTrulyEmpty(item));
      return priceListEmpty || !ObjectHelper.isTrulyEmpty(this.mForm.value, ['priceList', 'deadline']);
    }

    if (!_.isEqual(this.detail?.catToolIds, this.catTools.value)) {
      return true;
    }
    if (this.detail?.dailyVolume !== this.dailyVolume.value) {
      return true;
    }
    if (this.detail?.deadline !== DatetimeHelper.datetimeToStr(this.deadline.value)) {
      return true;
    }
    if (this.detail.deadlineTimezone !== this.deadlineTimezone.value) {
      return true;
    }
    if (!_.isEqual(this.detail.domainIds, this.domainIds.value)) {
      return true;
    }
    if (this.detail.otherNotes !== this.otherNotes.value) {
      return true;
    }
    if (this.detail.otherTools !== this.otherTools.value) {
      return true;
    }
    if (this.detail.projectStatus !== this.projectStatus.value) {
      return true;
    }
    if (this.detail.requestType !== this.requestType.value) {
      return true;
    }
    if (this.detail.sourceLanguage !== this.sourceLanguage.value) {
      return true;
    }
    if (this.detail.targetLanguage !== this.targetLanguage.value) {
      return true;
    }
    if (this.detail.totalVolume !== this.totalVolume.value) {
      return true;
    }
    if (!this.selectedQuickItem || this.detail.clientOrLeadId !== this.selectedQuickItem.id) {
      return true;
    }
    const requestService = this.detail.resourceRequestServices;
    const priceList = this.mForm.get('priceList')?.value.filter((item: any) => !ObjectHelper.isTrulyEmpty(item));
    if (!_.isEqual(requestService, priceList)) {
      return true;
    }
    return false;
  }

  onSubmit() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }

    this.saveOrSubmit(true);
  }

  saveOrSubmit(isSubmit: boolean) {
    const body = this.getBody(isSubmit);
    if (this.item) {
      this.resourceRequestService.update(this.item.id, body).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.toastService.success(isSubmit ? 'Resource Request is submitted!' : 'Resource Request is updated!');
          this.visibleChange.emit(false);
          this.reload.emit();
          return;
        }
        this.toastService.responseError(res);
      });
      return;
    }
    this.resourceRequestService.create(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        if (this.uploadingFiles?.length !== 0) {
          this.uploadingFiles.forEach((file: File, idx: number) => {
            this.resourceRequestService.uploadFile(res.data.id, file).subscribe((res: ApiResponseModel) => {});
          });
        }
        this.toastService.success(isSubmit ? 'Resource Request is submitted!' : 'Resource Request is updated!');
        this.visibleChange.emit(false);
        this.reload.emit();
        return;
      }
      this.toastService.responseError(res);
    });
  }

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
    this.priceList.insert(idx + 1, this.resourceRequestServiceForm());
  }

  removePrice(i: number) {
    this.priceList.removeAt(i);
  }

  onSearch(event: AutoCompleteCompleteEvent) {
    this.resourceRequestService.quickSearch(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.quickSearchList = (res.data || []) as QuickSearchModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onUploadFileChange(event: any) {
    if (event.type === 'add') {
      if (!event.files || event.files.length === 0) {
        return;
      }
      const file = event.files[event.files.length - 1];
      if (this.item) {
        this.resourceRequestService.uploadFile(this.item!.id, file).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            const fileObj = res.data;
            this.uploadFileModels = [...this.uploadFileModels, fileObj];
            this.uploadingFiles = [...this.uploadingFiles, file];
            return;
          }
          this.toastService.responseError(res);
        });
      } else {
        this.uploadFileModels = [...this.uploadFileModels, { name: file.name }];
        this.uploadingFiles = [...this.uploadingFiles, file];
      }
    }
    if (event.type === 'remove') {
      const fileModel = this.uploadFileModels[event.idx];
      if (this.item) {
        if (!fileModel.id) {
          return;
        }
        this.fileService.deleteFile(fileModel.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.uploadFileModels = this.uploadFileModels.filter((item, idx) => event.idx !== idx);
            this.uploadingFiles = this.uploadingFiles.filter((item, idx) => event.idx !== idx);
            return;
          }
          this.toastService.responseError(res);
        });
      } else {
        this.uploadFileModels = this.uploadFileModels.filter((item, idx) => event.idx !== idx);
        this.uploadingFiles = this.uploadingFiles.filter((item, idx) => event.idx !== idx);
      }
    }
  }

  onSetQuickSearchItem(event: any) {
    this.selectedQuickItem = event;
    if (typeof this.selectedQuickItem == 'string') {
      return;
    }
    this.leadScore.setValue(event.leadScore == -1 || !event.leadScore ? 'None' : event.leadScore);
  }

  resourceRequestServiceForm(item?: ResourceRequestServiceModel) {
    if (item) {
      return this.fb.group({
        id: [item.id],
        taskTypeId: [item.taskTypeId, [Validators.required]],
        numberOfResource: [item.numberOfResource, [Validators.required]],
        currencyId: [item.currencyId],
        rateUnit: [item.rateUnit],
        preferredBuyingRate: [item.preferredBuyingRate],
        maximumBuyingRate: [item.maximumBuyingRate],
      });
    }
    return this.fb.group({
      id: [null],
      taskTypeId: [null, [Validators.required]],
      numberOfResource: [null, [Validators.required]],
      currencyId: [null],
      rateUnit: [null],
      preferredBuyingRate: [null],
      maximumBuyingRate: [null],
    });
  }

  get canSave() {
    if (!this.item) {
      return true;
    }
    const roles = this.user.roles;
    if (roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.BOM)) {
      return true;
    }
    if (roles.includes(RoleEnum.SALES) || roles.includes(RoleEnum.AM) || roles.includes(RoleEnum.PM)) {
      if (this.item?.status == StatusConfirmationPending) {
        return true;
      }
      return this.isOwner();
    }
    if (roles.includes(RoleEnum.VM) && this.user.hasTeamLeadPermission) {
      if (this.item?.status == StatusCompleted) {
        return false;
      }
      return this.isOwner();
    }
    return false;
  }

  isOwner() {
    return this.user.id === this.item?.requestorId;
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
