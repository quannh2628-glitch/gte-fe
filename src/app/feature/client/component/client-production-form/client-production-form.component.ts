import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientProductionModel } from '@model/client/client-production.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';

@Component({
  selector: 'app-client-production-form',
  templateUrl: './client-production-form.component.html',
  styleUrl: './client-production-form.component.scss',
})
export class ClientProductionFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Input() formType = FormType.Create;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  mForm: FormGroup;
  submitted = false;
  buttonType = ButtonType;
  showHistory = false;
  detail: ClientProductionModel | null = null;
  selectedField = -1;
  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private toastService: ToastService,
    private elRef: ElementRef,
  ) {
    this.mForm = fb.group({
      overview: ['', [Validators.required]],
      scopeOfWork: ['', [Validators.required]],
      handOffProcess: ['', [Validators.required]],
      handBackProcess: ['', [Validators.required]],
      referenceMaterials: [''],
      linguisticQueryManagement: [''],
      technicalSupport: [''],
      note: [''],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (!item || !item.currentValue) {
      return;
    }
    this.clientService.getClientProductionProfile(this.item!.id).subscribe((res: ApiResponseModel) => {
      if (!res.succeeded) {
        this.toastService.responseError(res);
        return;
      }
      this.detail = res.data ? (res.data as ClientProductionModel) : null;
      if (this.detail) {
        this.bindFormData();
      }
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  _isChanged() {
    return false;
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }
    const body = {
      clientId: this.item!.id,
      ...this.mForm.value,
    };
    this.clientService.saveClientProductionProfile(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success(res.message);
        this.reload.emit();
        this.onClose();
      } else {
        this.toastService.responseError(res);
      }
    });
  }

  onShowHistory() {
    this.showHistory = true;
  }

  bindFormData() {
    this.overview.setValue(this.detail?.overview);
    this.scopeOfWork.setValue(this.detail?.scopeOfWork);
    this.handOffProcess.setValue(this.detail?.handOffProcess);
    this.handBackProcess.setValue(this.detail?.handBackProcess);
    this.referenceMaterials.setValue(this.detail?.referenceMaterials);
    this.linguisticQueryManagement.setValue(this.detail?.linguisticQueryManagement);
    this.technicalSupport.setValue(this.detail?.technicalSupport);
    this.note.setValue(this.detail?.note);
  }

  get overview() {
    return this.mForm.get('overview') as FormControl;
  }

  get scopeOfWork() {
    return this.mForm.get('scopeOfWork') as FormControl;
  }

  get handOffProcess() {
    return this.mForm.get('handOffProcess') as FormControl;
  }

  get handBackProcess() {
    return this.mForm.get('handBackProcess') as FormControl;
  }

  get referenceMaterials() {
    return this.mForm.get('referenceMaterials') as FormControl;
  }

  get linguisticQueryManagement() {
    return this.mForm.get('linguisticQueryManagement') as FormControl;
  }

  get technicalSupport() {
    return this.mForm.get('technicalSupport') as FormControl;
  }

  get note() {
    return this.mForm.get('note') as FormControl;
  }

  onScrollToField(number: number) {
    this.selectedField = number;
    if (!this.elRef) {
      return;
    }
    const elRef = this.elRef.nativeElement;
    const content = elRef.querySelector('.content');
    if (!content) {
      return;
    }
    const field = elRef.querySelector(`.field-${number}`);
    if (!field) {
      return;
    }
    content.scrollTo({
      top: field.offsetTop - 64 - 72,
      behavior: 'smooth',
    });
  }
}
