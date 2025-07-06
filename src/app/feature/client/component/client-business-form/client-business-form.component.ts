import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ClientBusinessModel } from '@model/client/client-business.model';
import { ClientModel, ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ClientBpProductLineService } from '@service/client/client-bp-product-line.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { CKEditorConfig } from '../../../../shared/constant/constant';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { AppState } from '../../../../shared/state/app.state';
import { BusinessDataService } from '../../service/business-data.service';

@Component({
  selector: 'app-client-business-form',
  templateUrl: './client-business-form.component.html',
  styleUrl: './client-business-form.component.scss',
  providers: [BusinessDataService],
})
export class ClientBusinessFormComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Input() client!: ClientTableModel;
  @Input() generalDetail?: ClientModel;

  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  detail?: ClientBusinessModel;
  mForm: FormGroup;
  submitted = false;
  showBusinessLog = false;
  showBusinessKPI = false;
  showBusinessReport = false;
  showContactList = false;
  buttonType = ButtonType;
  selectedField = -1;
  canEdit = false;
  ckEditorConfig: any = { ...CKEditorConfig };
  user?: UserModel;

  constructor(
    private fb: FormBuilder,
    private elRef: ElementRef,
    private clientService: ClientService,
    private toastService: ToastService,
    protected businessDataService: BusinessDataService,
    private clientBpProductLineService: ClientBpProductLineService,
    private confirmService: ConfirmDialogService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    this.mForm = this.fb.group({
      overview: ['', [Validators.required]],
      businessIntelligence: ['', [Validators.required]],
      clientDomain: ['', [Validators.required]],
      communicationNote: ['', [Validators.required]],
      scopeOfWork: ['', [Validators.required]],
      handOffProcess: ['', [Validators.required]],
      handBackProcess: ['', [Validators.required]],
      testimonial: this.fb.array([]),
    });
    this.addTestimonial();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { client, generalDetail } = changes;
    if (client && client.currentValue) {
      this.clientService.getClientBP(this.client!.id).subscribe((res: ApiResponseModel) => {
        if (res.succeeded) {
          this.detail = res.data as ClientBusinessModel;
          this.processData();
          return;
        }
        this.toastService.responseError(res);
      });
    }
    if (generalDetail && generalDetail.currentValue) {
      this._checkPermission();
    }
  }

  ngOnInit(): void {
    this.clientService.getClientBPDropdownItems().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.businessDataService.setTestimonial(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
    this.clientBpProductLineService.getDropdownItems().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.businessDataService.setServiceTypes(res.data);
        this.businessDataService.setServices(res.data);
        this.businessDataService.setExpertises(res.data);
        this.businessDataService.setLanguages(res.data);
        this.businessDataService.setUnits(res.data);
        this.businessDataService.setPriceStatus(res.data);
        return;
      }
      this.toastService.responseError(res);
    });
  }

  processData() {
    this.overview.setValue(this.detail?.overview);
    this.businessIntelligence.setValue(this.detail?.businessIntelligence);
    this.clientDomain.setValue(this.detail?.clientDomain);
    this.communicationNote.setValue(this.detail?.communicationNote);
    this.scopeOfWork.setValue(this.detail?.scopeOfWork);
    this.handOffProcess.setValue(this.detail?.handOffProcess);
    this.handBackProcess.setValue(this.detail?.handBackProcess);
    this.testimonial.clear();
    if (this.detail?.testimonial?.length && this.detail?.testimonial?.length !== 0) {
      this.detail?.testimonial.forEach((item) => {
        this.testimonial.push(
          this.fb.group({
            platform: [item.platform],
            link: [item.link],
          }),
        );
      });
    } else {
      this.addTestimonial();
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
    if (this.detail?.overview !== this.overview.value) {
      return true;
    }
    if (this.detail?.businessIntelligence !== this.businessIntelligence.value) {
      return true;
    }
    if (this.detail?.clientDomain !== this.clientDomain.value) {
      return true;
    }
    if (this.detail?.communicationNote !== this.communicationNote.value) {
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
    const detailTestimonial = this.detail?.testimonial || [];
    const formTestimonial = (this.testimonial.value || []).filter((item: any) => {
      return item.link || item.platform;
    });
    if (!_.isEqual(detailTestimonial, formTestimonial)) {
      return true;
    }
    return false;
  }

  onSave() {
    this.submitted = true;
    if (this.mForm.invalid) {
      return;
    }

    const testimonial = this.testimonial.getRawValue().filter((item: any) => {
      return item.link || item.platform;
    });

    const body = {
      clientId: this.client.id,
      ...this.mForm.value,
      testimonial,
    };
    this.clientService.saveClientBP(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Business Profile is updated!');
        this.reload.emit();
        this.detail = res.data as ClientBusinessModel;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  addTestimonial() {
    this.testimonial.push(
      this.fb.group({
        platform: [''],
        link: [''],
      }),
    );
  }

  get overview() {
    return this.mForm.get('overview') as FormControl;
  }

  get businessIntelligence() {
    return this.mForm.get('businessIntelligence') as FormControl;
  }

  get clientDomain() {
    return this.mForm.get('clientDomain') as FormControl;
  }

  get communicationNote() {
    return this.mForm.get('communicationNote') as FormControl;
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

  get testimonial() {
    return this.mForm.get('testimonial') as FormArray;
  }

  onShowBusinessReport() {
    this.showBusinessReport = true;
  }

  onShowBusinessKPI() {
    this.showBusinessKPI = true;
  }

  onShowBusinessLog() {
    this.showBusinessLog = true;
  }

  onShowBusinessContactList() {
    this.showContactList = true;
  }

  onRemoveTestimonial(idx: number) {
    this.testimonial.removeAt(idx);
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

  onManualSyncEmailContact() {
    this.clientService.manualSyncEmail(this.client.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.toastService.success('Email Contact is synced!');
        return;
      }
      this.toastService.responseError(res);
    });
  }

  private _checkPermission() {
    let canEdit = CommonHelper.hasPermission([PermissionEnum.CRM_CLI_EDT_BP]);
    const userId = this.user!.id;
    const roles = this.user?.roles || [];
    if (roles.includes(RoleEnum.SALES)) {
      if (userId !== this.generalDetail?.facingStaff1) {
        canEdit = false;
      }
    } else if (roles.includes(RoleEnum.AM) || roles.includes(RoleEnum.PM)) {
      if (userId !== this.generalDetail?.facingStaff1) {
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
      this.mForm.disable();
      this.ckEditorConfig = {
        ...CKEditorConfig,
        readOnly: true,
      };
    }
  }
}
