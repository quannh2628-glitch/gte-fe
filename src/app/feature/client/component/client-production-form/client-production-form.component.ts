import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { FormType } from '@enum/layout.type';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ClientProductionModel } from '@model/client/client-production.model';
import { ClientModel, ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CKEditorConfig } from '../../../../shared/constant/constant';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { AppState } from '../../../../shared/state/app.state';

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
  @Input() generalDetail?: ClientModel;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  mForm: FormGroup;
  submitted = false;
  buttonType = ButtonType;
  showHistory = false;
  detail: ClientProductionModel | null = null;
  selectedField = -1;
  canEdit = false;
  ckEditorConfig: any = { ...CKEditorConfig };
  user?: UserModel;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private toastService: ToastService,
    private elRef: ElementRef,
    private confirmService: ConfirmDialogService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    this.mForm = this.fb.group({
      overview: ['', [Validators.required]],
      scopeOfWork: ['', [Validators.required]],
      handOffProcess: ['', [Validators.required]],
      handBackProcess: ['', [Validators.required]],
      referenceMaterials: [''],
      linguisticQueryManagement: [''],
      technicalSupport: [''],
      note: [''],
    });
    !this.canEdit && this.mForm.disable();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item, generalDetail } = changes;
    if (item && item.currentValue) {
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
    if (generalDetail && generalDetail.currentValue) {
      this._checkPermission();
    }
  }

  onClose() {
    if (this._isChanged()) {
      this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.visibleChange.emit(false);
        }
      });
      return;
    }
    this.visibleChange.emit(false);
  }

  _isChanged() {
    if (this.detail?.overview != this.overview.value) {
      return true;
    }
    if (this.detail?.scopeOfWork !== this.scopeOfWork.value) {
      return true;
    }
    if (this.detail?.handOffProcess !== this.handOffProcess.value) {
      return true;
    }
    if (this.detail?.handBackProcess !== this.handBackProcess.value) {
      return true;
    }
    if (this.detail?.referenceMaterials !== this.referenceMaterials.value) {
      return true;
    }
    if (this.detail?.linguisticQueryManagement !== this.linguisticQueryManagement.value) {
      return true;
    }
    if (this.detail?.technicalSupport !== this.technicalSupport.value) {
      return true;
    }
    if (this.detail?.note !== this.note.value) {
      return true;
    }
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
        this.toastService.success('Production Profile is updated!');
        this.reload.emit();
        this.detail = res.data as ClientProductionModel;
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

  private _checkPermission() {
    let canEdit = CommonHelper.hasPermission([PermissionEnum.CRM_CLI_EDT_PP]);
    const userId = this.user!.id;
    const roles = this.user!.roles || [];

    if (roles.includes(RoleEnum.SALES)) {
      if (
        !(
          userId !== this.generalDetail!.facingStaff1 &&
          userId !== this.generalDetail!.facingStaff2 &&
          userId !== this.generalDetail!.facingStaff3
        )
      ) {
        canEdit = false;
      }
    } else if (roles.includes(RoleEnum.AM) || roles.includes(RoleEnum.PM)) {
      if (
        !(
          userId !== this.generalDetail!.facingStaff1 &&
          userId !== this.generalDetail!.facingStaff2 &&
          userId !== this.generalDetail!.facingStaff3 &&
          userId !== this.generalDetail!.am &&
          !this.generalDetail!.pMs.includes(userId)
        )
      ) {
        canEdit = false;
      }
    } else if (roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.ADMIN)) {
      canEdit = true;
    } else {
      canEdit = false;
    }
    this.canEdit = canEdit;
    if (!canEdit) {
      this.canEdit = false;
      this.ckEditorConfig = {
        ...CKEditorConfig,
        readOnly: true,
      };
      this.mForm.disable();
    }
  }
}
