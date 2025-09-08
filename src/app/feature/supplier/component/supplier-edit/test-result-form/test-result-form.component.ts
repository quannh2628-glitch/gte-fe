import { ChangeDetectorRef, Component, effect, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { DatetimeHelper } from '../../../../../shared/helper/datetime.helper';
import { DownloadHelper } from '../../../../../shared/helper/download.helper';
import { ObjectHelper } from '../../../../../shared/helper/object.helper';
import { AppState } from '../../../../../shared/state/app.state';
import { QuickSupplierModel } from '../../../model/quick-supplier.model';
import { SupplierTableModel } from '../../../model/supplier-table.model';
import { TestResultTableModel } from '../../../model/test-result.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';
import { SupplierService } from '../../../service/supplier.service';
import { TestResultDropdownService } from '../../../service/test-result-dropdown.service';

@Component({
  selector: 'app-test-result-form',
  templateUrl: './test-result-form.component.html',
  styleUrl: './test-result-form.component.scss',
})
export class TestResultFormComponent extends IFormLayoutComponent<TestResultTableModel> implements OnInit {
  @Input() supplier?: SupplierTableModel;
  needDetail = true;
  needReload = true;
  createdMessage = 'Test Result is added!';
  updatedMessage = 'Test Result is updated!';
  user!: UserModel;
  selectedQuickSupplier: any = '';
  quickSupplierList: QuickSupplierModel[] = [];
  isQuickSearching = false;
  lqaFile: File | null = null;
  override closeAfterCreate = false;
  @ViewChild('lqaForm', { static: true }) lqaFormTemplate!: TemplateRef<any>;

  constructor(
    private testResultService: SupplierTestResultService,
    fb: FormBuilder,
    toastService: ToastService,
    confirmService: ConfirmDialogService,
    public dropdown: TestResultDropdownService,
    protected supplierService: SupplierService,
    protected cdr: ChangeDetectorRef,
    private appState: AppState,
  ) {
    effect(() => {
      this.user = this.appState.profile()!;
      this.username.setValue(this.user.engName);
    });
    super(testResultService, fb, toastService, confirmService);
    console.log(this.appState.profile());
  }

  ngOnInit(): void {
    this.created$.subscribe(() => {
      this.cdr.detectChanges();
    });
  }

  override initForm(): void {
    this.mForm = this.fb.group({
      createdDate: [{ value: new Date(), disabled: true }],
      username: [{ value: '', disabled: true }],
      sourceLanguageId: [null, Validators.required],
      targetLanguageId: [null, Validators.required],
      serviceId: [null, Validators.required],
      score: [null, Validators.required],
      result: [null, Validators.required],
      lqaId: [],
      lqaForm: [],
      vmNote: [],
      domainIds: [[], Validators.required],
    });
  }

  override identify(): string | number {
    return this.item.id;
  }

  override toModel(data: any): TestResultTableModel {
    return data as TestResultTableModel;
  }

  override onGetDetailSuccess(data?: any): void {
    if (this.detail.lqaForm) {
      this.lqaFile = new File([], this.detail.lqaForm.name, {
        type: 'application/octet-stream',
        lastModified: new Date().getTime(),
      });
    }
    if (this.detail.lqaId) {
      this.selectedQuickSupplier = {
        id: this.detail.lqaId,
        fullName: this.detail.lqaName,
      };
    }
    this.serviceId.setValue(this.detail.serviceId);
    this.sourceLanguageId.setValue(this.detail.sourceLanguageId);
    this.targetLanguageId.setValue(this.detail.targetLanguageId);
    this.domainIds.setValue(this.detail.domainIds);
    this.score.setValue(this.detail.score);
    this.result.setValue(this.detail.result);
    this.vmNote.setValue(this.detail.vmNote);
  }

  override onSave(): void {
    this.submitted = true;
    if (!this.mForm.valid) {
      return;
    }
    const formData = new FormData();
    const formValue = this.mForm.value;
    formData.append('supplierId', this.supplier!.id);
    Object.keys(formValue).forEach((key) => {
      if (formValue[key] !== null && formValue[key] !== undefined) {
        if (key === 'createdDate') {
          formData.append(key, `${DatetimeHelper.dateToDateStr(formValue[key]!)}`);
        } else if (key === 'domainIds') {
          (this.domainIds.value || []).forEach((domainId: string) => {
            formData.append(key, domainId);
          });
        } else {
          formData.append(key, formValue[key]);
        }
      }
    });
    if (this.selectedQuickSupplier && typeof this.selectedQuickSupplier !== 'string') {
      formData.append('lqaId', this.selectedQuickSupplier.id);
    }
    if (this.lqaFile) {
      formData.append('lqaForm', this.lqaFile);
    }
    if (this.item) {
      return this.update(formData);
    }
    return this.create(formData);
  }

  override isChanged(): boolean {
    if (!this.detail) {
      const ignoreField = ['createdDate', 'username'];
      return !ObjectHelper.isTrulyEmpty(this.mForm.value, ignoreField);
    }
    const compareFields = ['serviceId', 'sourceLanguageId', 'targetLanguageId', 'domainIds', 'score', 'result', 'vmNote'];
    for (let field of compareFields) {
      if (this.detail?.[field] !== this.mForm.get(field)?.value) {
        return true;
      }
    }
    return false;
  }

  onQuickSearchChange() {
    this.isQuickSearching = false;
    if (typeof this.selectedQuickSupplier == 'string') {
      return;
    }
  }

  onSearchSupplier(event: AutoCompleteCompleteEvent) {
    this.isQuickSearching = false;
    if (!event.query || event.query.length < 2) {
      return;
    }
    this.supplierService.quickSearch(event.query).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.isQuickSearching = true;
        this.quickSupplierList = (res.data || []) as QuickSupplierModel[];
        this.cdr.detectChanges();
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onDownload(): void {
    if (!this.detail.lqaForm) {
      return;
    }
    this.testResultService.download(this.detail.lqaForm.id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, this.detail.lqaForm.name);
    });
  }

  get createdDate() {
    return this.mForm.controls['createdDate'] as FormControl;
  }

  get username() {
    return this.mForm.controls['username'] as FormControl;
  }

  get sourceLanguageId() {
    return this.mForm.get('sourceLanguageId') as FormControl;
  }

  get targetLanguageId() {
    return this.mForm.get('targetLanguageId') as FormControl;
  }

  get domainIds() {
    return this.mForm.get('domainIds') as FormControl;
  }

  get serviceId() {
    return this.mForm.get('serviceId') as FormControl;
  }

  get score() {
    return this.mForm.get('score') as FormControl;
  }

  get result() {
    return this.mForm.get('result') as FormControl;
  }

  get lqaId() {
    return this.mForm.get('lqaId') as FormControl;
  }

  get lqaForm() {
    return this.mForm.get('lqaForm');
  }

  get vmNote() {
    return this.mForm.get('vmNote') as FormControl;
  }
}
