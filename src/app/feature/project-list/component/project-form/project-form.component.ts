import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { RoleEnum } from '@enum/permission.enum';
import { ActBtnApprove, ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ToastService } from '@service/toast.service';
import { isObject } from 'lodash';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { AppState } from '../../../../shared/state/app.state';
import { DeadlineFormModel, LeadProjectInfo } from '../../model/project-form.model';
import { ProjectModel, ProjectTableModel } from '../../model/project-table.model';
import { QuickSearchClientModel } from '../../model/quick-search-client.model';
import { QuickSearchStaffModel } from '../../model/quick-search-staff.model';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { ProjectService } from '../../service/project.service';

@Component({
  selector: 'app-project-form',
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.scss',
})
export class ProjectFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item?: ProjectTableModel;
  @Input() leadId?: string;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  roleEnum = RoleEnum;
  mForm!: FormGroup;
  submitted = false;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];

  selectedClient?: QuickSearchClientModel | string | null;
  clientList: QuickSearchClientModel[] = [];
  disableQuickSearch = false;

  selectedSale?: QuickSearchStaffModel | string | null;
  saleList: QuickSearchStaffModel[] = [];
  disableQuickSearchSale = false;

  pmList: { staff: QuickSearchStaffModel | string | null; contribution?: number }[] = [];
  pmSuggestList: QuickSearchStaffModel[] = [];
  disableQuickSearchPM = false;

  amList: { staff: QuickSearchStaffModel | string | null; contribution?: number }[] = [];
  amSuggestList: QuickSearchStaffModel[] = [];
  disableQuickSearchAM = false;

  lpList: { sourceLanguage: number | null; targetLanguage: number | null }[] = [];
  disableLP = false;

  showMultipleDuplicate = false;
  deadlineList: DeadlineFormModel[] = [];
  disableDeadlineList = false;
  autoTags: string[] = [];

  user?: UserModel;
  detail?: ProjectModel;

  showHoEmailForm = false;
  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private toastService: ToastService,
    private appState: AppState,
    public dropdown: CreateDropdownService,
  ) {
    this.user = this.appState.profile()!;
  }
  ngOnChanges(changes: SimpleChanges): void {
    const { fromLead, item } = changes;
    if (fromLead && fromLead.currentValue) {
      this.projectService.getLeadProjectInfo(this.leadId!).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          const testProjectInfo = res.data as LeadProjectInfo;
          this.projectType.setValue(testProjectInfo.projectType);
          this.projectStatus.setValue(testProjectInfo.status);
          this.currencyId.setValue(testProjectInfo.currencyId);
          this.entityId.setValue(testProjectInfo.entityId);
          return;
        }
        this.toastService.responseError(res);
      });
    }
    if (item && item.currentValue) {
      this.projectService.getById(this.item!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          console.log(res.data);
          this.detail = res.data as ProjectModel;
          this.bindFormData();
          return;
        }
        this.toastService.responseError(res);
      });
    }
  }

  ngOnInit(): void {
    this.mForm = this.fb.group({
      clientId: [null, this.leadId ? [] : [Validators.required]],
      shortName: [{ value: '', disabled: true }],
      projectId: [{ value: '', disabled: true }],
      createdBy: [{ value: this.user!.engName, disabled: true }],
      name: ['', [Validators.required]],
      projectType: [CommonHelper.defaultValue(this.dropdown.projectTypes), [Validators.required]],
      status: ['', [Validators.required]],
      startDate: [new Date(), [Validators.required]],
      endDate: [null, [Validators.required]],
      runningDate: [null],
      serviceId: ['', [Validators.required]],
      domainIds: [[], [Validators.required]],
      notes: [''],
      currencyId: ['', [Validators.required]],
      entityId: [{ value: null, disabled: true }, [Validators.required]],
      revenueCredit: [{ value: null, disabled: true }],
      commType: [{ value: null, disabled: true }],
      tagIds: [[]],
    });
    this.mForm.get('domainIds')?.valueChanges.subscribe((value) => {
      this.generateAutoTags();
    });
    this.pmList.push({ staff: null });
    this.amList.push({ staff: null });
    this.lpList.push({ sourceLanguage: null, targetLanguage: null });
    this.deadlineList.push({
      deadline: null,
      deadlineTimezone: DatetimeHelper.currentWindowTz(),
      deliveryTime: null,
      deliveryTimezone: DatetimeHelper.currentWindowTz(),
      pmId: null,
      clientFacingId: null,
    });
  }

  bindFormData() {
    if (this.detail?.clientId) {
      this.clientId.setValue(this.detail.clientId);
      this.selectedClient = {
        id: this.detail.clientId,
        code: this.detail.clientCode,
        clientName: this.detail.clientName,
        currencyId: this.detail.currencyId,
        entityId: this.detail.entityId,
      };
    }
    this.projectId.setValue(this.detail?.code);
    this.createdBy.setValue(this.detail?.createdBy);
    this.projectName.setValue(this.detail?.name);
    this.projectType.setValue(this.detail?.projectType);
    this.projectStatus.setValue(this.detail?.status);
    this.startDate.setValue(DatetimeHelper.dateStrToDate(this.detail!.startDate));
    this.endDate.setValue(DatetimeHelper.dateStrToDate(this.detail!.endDate));
    this.runningDate.setValue(DatetimeHelper.dateStrToDate(this.detail!.runningDate));
    this.serviceId.setValue(this.detail!.serviceId);
    this.domainIds.setValue(this.detail!.domainIds);
    if (this.detail?.saleId) {
      this.selectedSale = {
        id: this.detail.saleId,
        engName: this.detail!.saleName!,
      };
    }
    if (this.detail?.aMs && this.detail.aMs.length !== 0) {
      this.amList = this.detail.aMs.map((item) => {
        return {
          staff: {
            id: item.staffId,
            engName: item.staffName,
          },
          contribution: item.contribution,
        };
      });
    }
    if (this.detail?.pMs && this.detail.pMs.length !== 0) {
      this.pmList = this.detail.pMs.map((item) => {
        return {
          staff: {
            id: item.staffId,
            engName: item.staffName,
          },
          contribution: item.contribution,
        };
      });
    }
    this.notes.setValue(this.detail?.notes);
    this.currencyId.setValue(this.detail?.currencyId);
    this.entityId.setValue(this.detail?.entityId);
    this.revenueCredit.setValue(this.detail?.revenueCredit);
    this.commType.setValue(this.detail?.type);
    if (this.detail?.languagePairs && this.detail?.languagePairs.length !== 0) {
      this.lpList = this.detail.languagePairs.map((item) => {
        return {
          sourceLanguage: item.sourceLanguage,
          targetLanguage: item.targetLanguage,
        };
      });
    }
    if (this.detail?.deadlines && this.detail.deadlines.length !== 0) {
      this.deadlineList = this.detail.deadlines.map((item) => {
        return {
          id: item.id,
          deadline: DatetimeHelper.dateStrToDate(item.deadline),
          deadlineTimezone: item.deadlineTimezone,
          deliveryTime: DatetimeHelper.dateStrToDate(item.deliveryTime),
          deliveryTimezone: item.deliveryTimezone,
          pmId: item.pmId,
          clientFacingId: item.clientFacingId,
        };
      });
    }
    this.autoTags = this.detail?.autoTags || [];
    this.tagIds.setValue(this.detail?.tagIds);
    this.checkControlEditable();
  }

  onClose() {
    this.visibleChange.emit(false);
    this.reload.emit();
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const body = {
      ...this.mForm.getRawValue(),
      clientId: isObject(this.selectedClient) ? this.selectedClient.id : null,
      entityId: isObject(this.selectedClient) ? this.selectedClient.entityId : null,
      leadId: null,
      startDate: DatetimeHelper.dateToDateStr(this.startDate.value),
      endDate: DatetimeHelper.dateToDateStr(this.endDate.value),
      runningDate: DatetimeHelper.dateToDateStr(this.runningDate.value),
      saleId: isObject(this.selectedSale) ? this.selectedSale.id : null,
      pMs: this.pmList
        .filter((item) => isObject(item.staff))
        .map((item) => {
          return {
            staffId: (item.staff as QuickSearchStaffModel).id,
            contribution: item.contribution,
          };
        }),
      aMs: this.amList
        .filter((item) => isObject(item.staff))
        .map((item) => {
          return {
            staffId: (item.staff as QuickSearchStaffModel).id,
            contribution: item.contribution,
          };
        }),
      languagePairs: this.lpList.filter((item) => item.sourceLanguage && item.targetLanguage),
      deadlines: this.deadlineList.map((item) => {
        return {
          deadline: DatetimeHelper.dateToDateStr(item.deadline),
          deadlineTimezone: item.deadlineTimezone,
          pmId: item.pmId,
          clientFacingId: item.clientFacingId,
        };
      }),
    };
    if (this.item) {
      this.projectService.update(this.item.id, body).subscribe((res: ApiResponseModel) => {
        if (!res.succeeded) {
          this.toastService.responseError(res);
          return;
        }
        this.toastService.success('Project is updated!');
        this.onClose();
        this.reload.emit();
        return;
      });
      return;
    }
    this.projectService.create(body).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.detail = res.data as ProjectModel;
      this.projectId.setValue(this.detail.code);
      this.actionList = [
        { ...ActBtnApprove, type: ButtonType.OutlinePrimary, label: 'HO to PM', command: () => this.onHOToPM() },
        { ...ActBtnCancel, command: () => this.onClose() },
      ];
      this.toastService.success('Project is created!');
    });
  }

  onHOToPM() {
    this.showHoEmailForm = true;
  }

  onQuickSetClient(client: any) {
    this.selectedClient = client;
    if (!this.selectedClient) {
      this.shortName.setValue(null);
      return;
    }
    if (typeof this.selectedClient == 'string') {
      return;
    }
    this.clientId.setValue(this.selectedClient.id);
    this.shortName.setValue(this.selectedClient.shortName);
    this.currencyId.setValue(this.selectedClient.currencyId);
    this.entityId.setValue(this.selectedClient.entityId);
    if (this.selectedClient.sale) {
      this.selectedSale = {
        id: this.selectedClient.sale.staffId,
        engName: this.selectedClient.sale.staffName,
      };
    }
    if (this.selectedClient.am) {
      this.amList.unshift({
        staff: {
          id: this.selectedClient.am.staffId,
          engName: this.selectedClient.am.staffName,
        },
        contribution: 0,
      });
    }
    if (this.selectedClient.pm) {
      this.pmList.unshift({
        staff: {
          id: this.selectedClient.pm.staffId,
          engName: this.selectedClient.pm.staffName,
        },
        contribution: 0,
      });
    }
  }

  onQuickSearchClient(event: AutoCompleteCompleteEvent) {
    this.projectService.quickSearchClient(event.query).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.clientList = (res.data || []) as QuickSearchClientModel[];
    });
  }

  onQuickSetStaff(role: RoleEnum, staff: any, index?: number) {
    switch (role) {
      case RoleEnum.SALES:
        this.selectedSale = staff;
        break;
      case RoleEnum.PM:
        this.pmList[index || 0].staff = staff;
        break;
      case RoleEnum.AM:
        this.amList[index || 0].staff = staff;
        break;
      default:
        break;
    }
  }

  onQuickSearchStaff(role: RoleEnum, event: AutoCompleteCompleteEvent) {
    let searchRole: RoleEnum[] = [];
    switch (role) {
      case RoleEnum.SALES:
        searchRole = [RoleEnum.SALES];
        break;
      case RoleEnum.PM:
        searchRole = [RoleEnum.AM, RoleEnum.PM, RoleEnum.VM];
        break;
      case RoleEnum.AM:
        searchRole = [RoleEnum.AM];
        break;
      default:
        break;
    }
    this.projectService.quickSearchStaff(searchRole, event.query).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      switch (role) {
        case RoleEnum.SALES:
          this.saleList = (res.data || []) as QuickSearchStaffModel[];
          break;
        case RoleEnum.PM:
          this.pmSuggestList = (res.data || []) as QuickSearchStaffModel[];
          break;
        case RoleEnum.AM:
          this.amSuggestList = (res.data || []) as QuickSearchStaffModel[];
          break;
        default:
          break;
      }
    });
  }

  onAddPM(i: number) {
    this.pmList.splice(i + 1, 0, { staff: null, contribution: 0 });
  }

  onRemovePM(i: number) {
    this.pmList.splice(i, 1);
  }

  onAddAM(i: number) {
    this.amList.splice(i + 1, 0, { staff: null, contribution: 0 });
  }

  onRemoveAM(i: number) {
    this.amList.splice(i, 1);
  }

  onAddLP(i: number) {
    this.lpList.splice(i + 1, 0, { sourceLanguage: null, targetLanguage: null });
  }

  onRemoveLP(i: number) {
    this.lpList.splice(i, 1);
  }

  onMultipleDuplicate() {
    this.showMultipleDuplicate = true;
  }
  onAddDeadline(i: number) {
    this.deadlineList.splice(i + 1, 0, {
      deadline: null,
      deadlineTimezone: null,
      deliveryTime: null,
      deliveryTimezone: null,
      pmId: null,
      clientFacingId: null,
    });
  }

  onRemoveDeadline(i: number) {
    this.deadlineList.splice(i, 1);
  }
  onSetNumOfDuplicate(num: number) {
    for (let i = 0; i < num; i++) {
      this.deadlineList.push({
        deadline: null,
        deadlineTimezone: DatetimeHelper.currentWindowTz(),
        deliveryTime: null,
        deliveryTimezone: DatetimeHelper.currentWindowTz(),
        pmId: null,
        clientFacingId: null,
      });
    }
  }

  generateAutoTags() {
    this.autoTags = [];
    const domains = this.dropdown.domains.filter((d) => this.domainIds.value.includes(d.value));
    this.autoTags.push(...domains.map((d) => d.label));
    const languages = this.dropdown.languages;
    this.lpList.forEach((lp) => {
      const source = languages.find((l) => l.value === lp.sourceLanguage);
      const target = languages.find((l) => l.value === lp.targetLanguage);
      if (source && target) {
        this.autoTags.push(`${source.label} -> ${target.label}`);
      }
    });
  }

  isObject(o: any) {
    return CommonHelper.isObject(o);
  }

  checkControlEditable() {
    if (this.item?.isLocked) {
      this.disableForm();
      return;
    }
    const roles = this.user?.roles!;
    if (roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.ACC)) {
      return;
    }
    if (roles.includes(RoleEnum.SALES)) {
      const inPrj = this.detail?.saleId == this.user?.id;
      if (!inPrj) {
        this.disableForm();
      } else {
        this.disableGeneralInfo();
      }
    }
    if (roles.includes(RoleEnum.AM)) {
    }
    if (roles.includes(RoleEnum.PM)) {
    }
    return true;
  }

  private disableForm() {
    this.mForm.disable();
    this.disableQuickSearch = true;
    this.disableQuickSearchSale = true;
    this.disableQuickSearchPM = true;
    this.disableQuickSearchAM = true;
    this.disableLP = true;
    this.disableDeadlineList = true;
  }
  private disableGeneralInfo() {
    this.disableQuickSearch = true;
    this.projectName.disable();
    this.projectType.disable();
    this.projectStatus.disable();
    this.startDate.disable();
    this.endDate.disable();
    this.runningDate.disable();
    this.serviceId.disable();
    this.domainIds.disable();
    this.notes.disable();
    this.currencyId.disable();
    this.entityId.disable();
    this.revenueCredit.disable();
    this.commType.disable();
    this.disableQuickSearchSale = true;
    this.disableQuickSearchPM = true;
    this.disableQuickSearchAM = true;
  }
  get deadlinePMList() {
    return this.pmList.filter((item) => item.staff).map((item) => item.staff);
  }
  get deadlineAMList() {
    return this.amList.filter((item) => item.staff).map((item) => item.staff);
  }
  get clientId() {
    return this.mForm.get('clientId') as FormControl;
  }
  get shortName() {
    return this.mForm.get('shortName') as FormControl;
  }
  get projectId() {
    return this.mForm.get('projectId') as FormControl;
  }
  get createdBy() {
    return this.mForm.get('createdBy') as FormControl;
  }
  get projectName() {
    return this.mForm.get('name') as FormControl;
  }
  get projectType() {
    return this.mForm.get('projectType') as FormControl;
  }
  get projectStatus() {
    return this.mForm.get('status') as FormControl;
  }
  get startDate() {
    return this.mForm.get('startDate') as FormControl;
  }
  get endDate() {
    return this.mForm.get('endDate') as FormControl;
  }
  get runningDate() {
    return this.mForm.get('runningDate') as FormControl;
  }
  get serviceId() {
    return this.mForm.get('serviceId') as FormControl;
  }
  get domainIds() {
    return this.mForm.get('domainIds') as FormControl;
  }
  get notes() {
    return this.mForm.get('notes') as FormControl;
  }
  get currencyId() {
    return this.mForm.get('currencyId') as FormControl;
  }
  get entityId() {
    return this.mForm.get('entityId') as FormControl;
  }
  get revenueCredit() {
    return this.mForm.get('revenueCredit') as FormControl;
  }
  get commType() {
    return this.mForm.get('commType') as FormControl;
  }
  get tagIds() {
    return this.mForm.get('tagIds') as FormControl;
  }
}
