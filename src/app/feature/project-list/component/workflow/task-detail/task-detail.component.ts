import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { FileModel } from '@model/file.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { FileService } from '@service/file.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { CheckboxChangeEvent } from 'primeng/checkbox';
import { SelectChangeEvent } from 'primeng/select';
import { DatetimeHelper } from '../../../../../shared/helper/datetime.helper';
import { FileHelper } from '../../../../../shared/helper/file.helper';
import { TaskStatusEnum } from '../../../enum/workflow.enum';
import { FuzyModeModel } from '../../../model/fuzy-mode.model';
import { ProjectTableModel } from '../../../model/project-table.model';
import { TaskHoEmailModel } from '../../../model/task-ho-email.model';
import { TaskServiceSupplierModel } from '../../../model/task-service-supplier.model';
import { TaskSupplierQuicksearchModel } from '../../../model/task-supplier-quicksearch.model';
import { ProjectLangPairModel, TaskDetailModel, TaskTableModel, WorkflowDeadlineModel } from '../../../model/workflow.model';
import { TaskDataService } from '../../../service/task-data.service';
import { WorkflowDataService } from '../../../service/workflow-data.service';
import { WorkflowService } from '../../../service/workflow.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss',
})
export class TaskDetailComponent implements OnChanges {
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  buttonType = ButtonType;
  project!: ProjectTableModel;
  @Input() langPair?: ProjectLangPairModel;
  @Input() task!: TaskTableModel;
  @Output() visibleChange = new EventEmitter();
  @Output() setDetail = new EventEmitter();
  @Output() hoEmail = new EventEmitter();
  detail?: TaskDetailModel;
  mForm!: FormGroup;
  submitted = false;
  selectedQuickItem?: any | string;
  quickSearchList: TaskSupplierQuicksearchModel[] = [];
  serviceList: TaskServiceSupplierModel[] = [];
  selectedServiceId?: string;
  showFuzyMode = false;
  workingFilesModel: FileModel[] = [];
  workingFiles: any[] = [];
  referenceFilesModel: FileModel[] = [];
  referenceFiles: any[] = [];
  otherFilesModel: FileModel[] = [];
  otherFiles: any[] = [];
  fuzyModeList: FuzyModeModel[] = [];
  disableSupplierSearch = false;
  taskStatusEnum = TaskStatusEnum;
  isShowHOEmail = false;
  constructor(
    private workflowService: WorkflowService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private fb: FormBuilder,
    private fileService: FileService,
    public dropdown: TaskDataService,
    private workflowDataService: WorkflowDataService,
  ) {
    this.project = this.workflowDataService.project!;
    this.mForm = this.fb.group({
      languagePair: [{ value: '', disabled: true }],
      previousWorkflowId: [null],
      ho: [DatetimeHelper.firstOfDay(new Date())],
      hoTimezone: [DatetimeHelper.currentWindowTz()],
      hb: [{ value: null, disabled: true }],
      hbTimezone: [{ value: null, disabled: true }],
      translatorId: [null],
      serviceId: [null, [Validators.required]],
      unitPrice: [null, [Validators.required]],
      currencyUnit: [{ value: '', disabled: true }],
      quantity: [null, [Validators.required]],
      requiredDeliverablesIds: [[], [Validators.required]],
      catToolIds: [[], [Validators.required]],
      domainIds: [[]],
      uploadType: [null],
      fileLocation: [null],
      fileComponent: [null],
      instruction: [null],
      workflowDeadlines: fb.array([]),
    });
    (this.mForm.get('workflowDeadlines') as FormArray).push(
      this.fb.group({
        deadline: [null, [Validators.required]],
        deadlineTimezone: [null, [Validators.required]],
        deliveryTime: [{ value: null, disabled: true }],
        deliveryTimezone: [{ value: null, disabled: true }],
        volumeToDeadline: [null, [Validators.required]],
        note: [null],
      }),
    );
  }

  addDeadline(idx?: number, item?: WorkflowDeadlineModel) {
    if (!idx) {
      idx = this.workflowDeadlines.length;
    }
    if (!item) {
      this.workflowDeadlines.insert(
        idx + 1,
        this.fb.group({
          deadline: [DatetimeHelper.firstOfDay(new Date()), [Validators.required]],
          deadlineTimezone: [DatetimeHelper.currentWindowTz(), [Validators.required]],
          deliveryTime: [{ value: null, disabled: true }],
          deliveryTimezone: [{ value: null, disabled: true }],
          volumeToDeadline: [null, [Validators.required]],
          note: [null],
        }),
      );
    } else {
      this.workflowDeadlines.insert(
        idx + 1,
        this.fb.group({
          id: [item.id],
          deadline: [item.deadline, [Validators.required]],
          deadlineTimezone: [item.deadlineTimezone, [Validators.required]],
          deliveryTime: [{ value: item.deliveryTime, disabled: true }],
          deliveryTimezone: [{ value: item.deliveryTimezone, disabled: true }],
          volumeToDeadline: [item.volumeToDeadline, [Validators.required]],
          note: [item.note],
        }),
      );
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { task } = changes;
    if (task && task.currentValue) {
      this.getDetail();
    }
  }

  bindFormData() {
    this.languagePair.setValue(this.detail!.languagePair);
    this.previousWorkflowId.setValue(this.detail?.previousWorkflowId);
    this.detail?.ho && this.ho.setValue(DatetimeHelper.datetimeStrToDate(this.detail?.ho));
    this.detail?.hoTimezone && this.hoTimezone.setValue(this.detail?.hoTimezone);
    this.hb.setValue(DatetimeHelper.datetimeStrToDate(this.detail?.hb));
    this.hbTimezone.setValue(this.detail?.hbTimezone);
    if (this.detail?.translatorId) {
      this.selectedQuickItem = {
        id: this.detail?.translatorId!,
        fullName: this.detail?.translator!,
      };
      this.disableSupplierSearch = true;
      this.getServiceBySupplierId(this.detail!.translatorId!, true);
    } else {
      this.disableSupplierSearch = false;
    }
    this.requiredDeliverablesIds.setValue(this.detail?.requiredDeliverablesIds || []);
    this.catToolIds.setValue(this.detail?.catToolIds || []);
    this.domainIds.setValue(this.detail?.domainIds || []);
    this.uploadType.setValue(this.detail?.uploadType ? [this.detail.uploadType] : []);
    this.fileLocation.setValue(this.detail?.fileLocation);
    this.fileComponent.setValue(this.detail?.fileComponent);
    this.instruction.setValue(this.detail?.instruction);
    if (this.detail?.workflowDeadlines && this.detail.workflowDeadlines.length !== 0) {
      this.workflowDeadlines.clear();
      (this.detail.workflowDeadlines || []).forEach((item, idx) => {
        this.addDeadline(undefined, item);
      });
    }
    ({ fileObjects: this.workingFilesModel, files: this.workingFiles } = FileHelper.setFiles(this.detail!.workflowWorkings));
    ({ fileObjects: this.referenceFilesModel, files: this.referenceFiles } = FileHelper.setFiles(this.detail!.workflowReferences));
    ({ fileObjects: this.otherFilesModel, files: this.otherFiles } = FileHelper.setFiles(this.detail!.workflowOthers));
    if (this.detail?.statusName == TaskStatusEnum.CONFIRMATION_PENDING) {
      this.disableSupplierSearch = true;
      this.previousWorkflowId.disable();
      this.previousWorkflowId.updateValueAndValidity();
    }
  }

  onAddDeadline(idx: number) {
    this.addDeadline(idx);
  }

  onRemoveDeadline(idx: number) {
    this.workflowDeadlines.removeAt(idx);
  }

  onSetQuickSearchItem($event: any) {
    if (typeof this.selectedQuickItem == 'string') {
      return;
    }
    this.getServiceBySupplierId((this.selectedQuickItem as TaskSupplierQuicksearchModel).id);
  }

  getServiceBySupplierId(id: string, formDetail = false) {
    this.workflowService
      .serviceBySupplierAndLangPair(id, this.langPair!.sourceLanguage, this.langPair!.targetLanguage)
      .subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.serviceList = (res.data || []) as TaskServiceSupplierModel[];
          if (formDetail) {
            this.selectedServiceId = this.detail?.serviceId;
            this.serviceId.setValue(this.detail?.serviceId);
            this.unitPrice.setValue(this.detail?.unitPrice);
            this.currencyUnit.setValue(`${this.detail?.currency}/${this.detail?.unit}`);
            this.quantity.setValue(this.detail?.quantity);
          } else {
            this.selectedServiceId = undefined;
            this.serviceId.setValue(null);
            this.unitPrice.setValue(null);
            this.currencyUnit.setValue(null);
            this.quantity.setValue(null);
          }
          return;
        }
        this.toastService.responseError(res);
      });
  }

  onSearch(event: AutoCompleteCompleteEvent) {
    this.workflowService.quickSearchSupplier(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.quickSearchList = (res.data || []) as TaskSupplierQuicksearchModel[];
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSelectService(event: SelectChangeEvent) {
    const service = this.serviceList.find((s) => s.id === event.value);
    this.selectedServiceId = event.value;
    this.unitPrice.setValue(service?.rate);
    this.currencyUnit.setValue(`${service?.currencyName} / ${service?.unit}`);
    if (service?.unit == 'Word') {
      this.workflowService.fuzyMode(this.selectedServiceId!, this.task.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          if ((res.data || []).length === 0) {
            return;
          }
          this.showFuzyMode = true;
        }
        this.toastService.responseError(res);
      });
    }
  }

  onCheckboxChange(event: CheckboxChangeEvent) {
    if (event.checked?.length !== 0) {
      this.uploadType.setValue([event.checked[event.checked.length - 1]]);
    }
  }

  onUploadFileChange(event: any, fileType: string) {
    if (event.type === 'add') {
      if (!event.files || event.files.length === 0) {
        return;
      }
      const file = event.files[event.files.length - 1];
      const formData = new FormData();
      formData.append('Type', fileType);
      formData.append('TaskFile', file);
      this.workflowService.uploadTaskFile(this.task!.id, formData).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const fileObj = res.data;
          switch (fileType) {
            case 'WorkflowWorking':
              this.workingFilesModel = [...this.workingFilesModel, fileObj];
              this.workingFiles = [...this.workingFiles, file];
              break;
            case 'WorkflowReference':
              this.referenceFilesModel = [...this.referenceFilesModel, fileObj];
              this.referenceFiles = [...this.referenceFiles, file];
              break;
            case 'WorkflowOther':
              this.otherFilesModel = [...this.otherFilesModel, fileObj];
              this.otherFiles = [...this.otherFiles, file];
              break;
            default:
              break;
          }
          return;
        }
        this.toastService.responseError(res);
      });
    }
    if (event.type === 'remove') {
      let fileModel;
      switch (fileType) {
        case 'WorkflowWorking':
          fileModel = this.workingFilesModel[event.idx];
          break;
        case 'WorkflowReference':
          fileModel = this.referenceFilesModel[event.idx];
          break;
        case 'WorkflowOther':
          fileModel = this.otherFilesModel[event.idx];
          break;
        default:
          break;
      }
      if (!fileModel?.id) {
        return;
      }
      this.fileService.deleteFile(fileModel.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          switch (fileType) {
            case 'WorkflowWorking':
              this.workingFilesModel = this.workingFilesModel.filter((item, idx) => event.idx !== idx);
              this.workingFiles = this.workingFiles.filter((item, idx) => event.idx !== idx);
              break;
            case 'WorkflowReference':
              this.referenceFilesModel = this.referenceFilesModel.filter((item, idx) => event.idx !== idx);
              this.referenceFiles = this.referenceFiles.filter((item, idx) => event.idx !== idx);
              break;
            case 'WorkflowOther':
              this.otherFilesModel = this.otherFilesModel.filter((item, idx) => event.idx !== idx);
              this.otherFiles = this.otherFiles.filter((item, idx) => event.idx !== idx);
              break;
            default:
              break;
          }
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  onAssign() {
    this.isShowHOEmail = true;
    const body = this.validateData();
    if (!body) {
      return;
    }
    this.workflowService.assignTask(this.task!.id, body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Task is assigned and HO email is sent to the Supplier!');
        if (this.isShowHOEmail) {
          this.isShowHOEmail = false;
          this.hoEmail.emit(res.data as TaskHoEmailModel);
          return;
        }

        this.detail = res.data.taskDetail;
        this.bindFormData();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSave() {
    this.isShowHOEmail = false;
    const body = this.validateData();
    if (!body) {
      return;
    }
    this.updateTask(body);
  }

  onSaveAndSendUpdate() {
    this.isShowHOEmail = true;
    const body = this.validateData();
    if (!body) {
      return;
    }
    this.updateTask(body);
  }

  updateTask(body: any) {
    this.workflowService.updateTask(this.task!.id, body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Task is updated!');
        if (this.isShowHOEmail) {
          this.isShowHOEmail = false;
          this.hoEmail.emit(res.data.hoEmail as TaskHoEmailModel);
          return;
        }
        this.detail = res.data.taskDetail;
        this.bindFormData();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  validateData() {
    this.submitted = true;
    if (!this.mForm.valid) {
      return null;
    }
    if (!this.selectedQuickItem || typeof this.selectedQuickItem === 'string') {
      return null;
    }
    const uploadType = this.uploadType.value.length == 0 ? null : this.uploadType.value[0];

    const body = {
      ...this.mForm.getRawValue(),
      uploadType,
      ho: DatetimeHelper.datetimeToStr(this.mForm.value.ho),
      workflowDeadlines: this.mForm.value.workflowDeadlines.map((i: any) => ({
        ...i,
        deadline: DatetimeHelper.datetimeToStr(i.deadline),
        deliveryTime: DatetimeHelper.datetimeToStr(i.deliveryTime),
      })),
      fuzyModes: this.fuzyModeList,
      translatorId: this.selectedQuickItem.id,
    };
    return body;
  }

  onClose() {
    if (this.isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirm: boolean) => {
        if (confirm) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  isChanged() {
    return false;
  }

  onSaveFuzyMode(fuzyList: FuzyModeModel[]) {
    this.fuzyModeList = fuzyList;
    this.quantity.setValue(this.fuzyModeList.reduce((total, item) => total + item.wwc, 0));
  }

  onRemoveSupplier() {
    this.confirmService.confirmProcess('Are you sure to remove the supplier from this Task?')?.subscribe((confirm: boolean) => {
      if (confirm) {
        this.workflowService.removeSupplier(this.task!.id).subscribe((res: ApiResponseModel) => {
          if (res.succeeded) {
            this.toastService.success('Supplier is removed!');
            this.getDetail();
            return;
          }
          this.toastService.responseError(res);
        });
      }
    });
  }

  onAccept() {
    this.confirmService
      .confirmProcess(
        'This action will change the Task from ‘Confirmation Pending’ to ‘Working’. Are you sure to perform this action for the supplier?',
      )
      ?.subscribe((confirm: boolean) => {
        if (confirm) {
          this.workflowService.acceptTaskByPM(this.task!.id).subscribe((res: ApiResponseModel) => {
            if (res.succeeded) {
              this.toastService.success('Task is accepted for the Supplier!');
              this.getDetail();
              return;
            }
            this.toastService.responseError(res);
          });
        }
      });
  }

  getDetail() {
    this.workflowService.getById(this.task.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail = res.data as TaskDetailModel;
        this.setDetail.emit(this.detail);
        this.bindFormData();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onSendPO() {}

  onAbort() {
    this.confirmService
      .confirmProcess(`Are you sure to ${this.detail?.isAborted ? 'undo abort' : 'abort'} this Task?`)
      ?.subscribe((confirm: boolean) => {
        if (confirm) {
          this.workflowService.abortTask(this.task!.id, !this.detail!.isAborted).subscribe((res: ApiResponseModel) => {
            if (res.succeeded) {
              if (this.detail!.isAborted) {
                this.toastService.success('Task is resumed!');
              } else {
                this.toastService.success('Task is aborted. Please cancel the PO if the task is no longer used!');
              }
              this.getDetail();
              return;
            }
            this.toastService.responseError(res);
          });
        }
      });
  }

  get languagePair() {
    return this.mForm.get('languagePair') as FormControl;
  }
  get previousWorkflowId() {
    return this.mForm.get('previousWorkflowId') as FormControl;
  }

  get ho() {
    return this.mForm.get('ho') as FormControl;
  }

  get hoTimezone() {
    return this.mForm.get('hoTimezone') as FormControl;
  }

  get hb() {
    return this.mForm.get('hb') as FormControl;
  }

  get hbTimezone() {
    return this.mForm.get('hbTimezone') as FormControl;
  }

  get translatorId() {
    return this.mForm.get('translatorId') as FormControl;
  }

  get serviceId() {
    return this.mForm.get('serviceId') as FormControl;
  }

  get unitPrice() {
    return this.mForm.get('unitPrice') as FormControl;
  }

  get currencyUnit() {
    return this.mForm.get('currencyUnit') as FormControl;
  }

  get quantity() {
    return this.mForm.get('quantity') as FormControl;
  }

  get requiredDeliverablesIds() {
    return this.mForm.get('requiredDeliverablesIds') as FormControl;
  }

  get catToolIds() {
    return this.mForm.get('catToolIds') as FormControl;
  }

  get domainIds() {
    return this.mForm.get('domainIds') as FormControl;
  }

  get uploadType() {
    return this.mForm.get('uploadType') as FormControl;
  }

  get fileLocation() {
    return this.mForm.get('fileLocation') as FormControl;
  }

  get fileComponent() {
    return this.mForm.get('fileComponent') as FormControl;
  }

  get instruction() {
    return this.mForm.get('instruction') as FormControl;
  }

  get workflowDeadlines() {
    return this.mForm.get('workflowDeadlines') as FormArray;
  }
}
