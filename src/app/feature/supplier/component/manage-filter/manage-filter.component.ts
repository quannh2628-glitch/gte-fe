import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { AutoCompleteCompleteEvent } from 'primeng/autocomplete';
import { QuickSupplierModel } from '../../model/quick-supplier.model';
import { FilterDropdownService } from '../../resolver/filter-dropdown.service';
import { SupplierService } from '../../service/supplier.service';

@Component({
  selector: 'app-manage-filter',
  templateUrl: './manage-filter.component.html',
  styleUrl: './manage-filter.component.scss',
})
export class ManageFilterComponent {
  @Input() totalRecords: number = 0;
  buttonType = ButtonType;
  showMoreFilter = true;
  mForm: FormGroup;
  selectedQuickSupplier: any = '';
  quickSupplierList: QuickSupplierModel[] = [];
  @Output() quickFilter = new EventEmitter();
  @Output() filter = new EventEmitter();
  @Output() clear = new EventEmitter();
  isSearched = false;
  isQuickSearching = false;

  constructor(
    private fb: FormBuilder,
    private supplierService: SupplierService,
    private confirmService: ConfirmDialogService,
    private toastService: ToastService,
    private cdr: ChangeDetectorRef,
    public dropdown: FilterDropdownService,
  ) {
    this.mForm = this.fb.group({
      sourceLanguages: [],
      targetLanguages: [],
      availabilities: [],
      domains: [],
      services: [],
      catTools: [],
      unit: [],
      rateFrom: [],
      rateTo: [],
      currency: [],
      statuses: [],
      country: [],
      vmInCharge: [],
      supplierLevel: [],
    });
  }

  onQuickSearchChange() {
    this.isQuickSearching = false;
    if (typeof this.selectedQuickSupplier == 'string') {
      return;
    }
    this.isSearched = true;
    this.quickFilter.emit(this.selectedQuickSupplier.id);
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

  onToggleMoreFilter() {
    this.showMoreFilter = !this.showMoreFilter;
  }

  onRefreshQuickSearch() {
    this.selectedQuickSupplier = '';
    this.quickFilter.emit('');
  }

  onSearch() {
    this.isSearched = true;
    this.filter.emit(this.mForm.value);
  }

  onClear() {
    this.isSearched = false;
    this.onRefreshQuickSearch();
    this.mForm.reset();
    this.clear.emit();
  }

  onChangeLevel(value: string | number) {
    this.supplierLevel.setValue([value]);
  }

  get sourceLanguages() {
    return this.mForm.get('sourceLanguages') as FormControl;
  }

  get targetLanguages() {
    return this.mForm.get('targetLanguages') as FormControl;
  }

  get availabilities() {
    return this.mForm.get('availabilities') as FormControl;
  }

  get domains() {
    return this.mForm.get('domains') as FormControl;
  }

  get services() {
    return this.mForm.get('services') as FormControl;
  }

  get catTools() {
    return this.mForm.get('catTools') as FormControl;
  }

  get unit() {
    return this.mForm.get('unit') as FormControl;
  }

  get rateFrom() {
    return this.mForm.get('rateFrom') as FormControl;
  }

  get rateTo() {
    return this.mForm.get('rateTo') as FormControl;
  }

  get currency() {
    return this.mForm.get('currency') as FormControl;
  }

  get statuses() {
    return this.mForm.get('statuses') as FormControl;
  }

  get country() {
    return this.mForm.get('country') as FormControl;
  }

  get vmInCharge() {
    return this.mForm.get('vmInCharge') as FormControl;
  }

  get supplierLevel() {
    return this.mForm.get('supplierLevel') as FormControl;
  }
}
