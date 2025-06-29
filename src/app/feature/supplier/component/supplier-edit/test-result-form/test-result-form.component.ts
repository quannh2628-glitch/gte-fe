import { ChangeDetectorRef, Component, effect, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { IFormLayoutComponent } from '../../../../../shared/component/iform-layout.component';
import { AppState } from '../../../../../shared/state/app.state';
import { QuickSupplierModel } from '../../../model/quick-supplier.model';
import { TestResultTableModel } from '../../../model/test-result.model';
import { SupplierTestResultService } from '../../../service/supplier-test-result.service';
import { SupplierService } from '../../../service/supplier.service';
import { TestResultDropdownService } from '../../../service/test-result-dropdown.service';

@Component({
  selector: 'app-test-result-form',
  templateUrl: './test-result-form.component.html',
  styleUrl: './test-result-form.component.scss',
  providers: [TestResultDropdownService],
})
export class TestResultFormComponent extends IFormLayoutComponent<TestResultTableModel> implements OnInit {
  needDetail = true;
  needReload = true;
  createdMessage = 'Test Result is created!';
  updatedMessage = 'Test Result is updated!';
  user!: UserModel;
  selectedQuickSupplier: any = '';
  quickSupplierList: QuickSupplierModel[] = [];
  isQuickSearching = false;

  constructor(
    testResultService: SupplierTestResultService,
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
      this.translatorId.setValue(this.user.engName);
    });
    super(testResultService, fb, toastService, confirmService);
  }

  ngOnInit(): void {}

  override initForm(): void {
    this.mForm = this.fb.group({
      createdDate: [{ value: new Date(), disabled: true }],
      translatorId: [{ value: '', disabled: true }],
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
    return 'id';
  }

  override toModel(data: any): TestResultTableModel {
    return data as TestResultTableModel;
  }

  override onGetDetailSuccess(data?: any): void {}

  override onSave(): void {}

  override isChanged(): boolean {
    return true;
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

  get createdDate() {
    return this.mForm.controls['createdDate'] as FormControl;
  }

  get translatorId() {
    return this.mForm.get('translatorId') as FormControl;
  }

  get sourceLanguageId() {
    return this.mForm.get('sourceLanguageId') as FormControl;
  }

  get targetLanguageId() {
    return this.mForm.get('targetLanguageId') as FormControl;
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

  get domainIds() {
    return this.mForm.get('domainId') as FormControl;
  }
}
