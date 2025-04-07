import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ClientBusinessModel } from '@model/client/client-business.model';
import { ClientTableModel } from '@model/client/client.model';
import { ClientService } from '@service/client.service';
import { ToastService } from '@service/toast.service';
import { BusinessDataService } from '../../service/business-data.service';

@Component({
  selector: 'app-client-business-form',
  templateUrl: './client-business-form.component.html',
  styleUrl: './client-business-form.component.scss',
  providers: [BusinessDataService],
})
export class ClientBusinessFormComponent implements OnChanges, OnInit {
  @Input() visible = false;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();
  @Input() client?: ClientTableModel;
  detail?: ClientBusinessModel;
  mForm: FormGroup;
  showBusinessLog = false;
  showBusinessKPI = false;
  showBusinessReport = false;
  showContactList = false;
  buttonType = ButtonType;

  constructor(
    private fb: FormBuilder,
    private clientService: ClientService,
    private toastService: ToastService,
    private businessDataService: BusinessDataService,
  ) {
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
    const { client } = changes;
    if (!client || !client.currentValue) {
      return;
    }
    this.clientService.getClientBP(this.client!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.detail = res.data as ClientBusinessModel;
        this.processData();
        return;
      }
      this.toastService.error(res.message);
    });
  }

  ngOnInit(): void {
    this.clientService.getClientBPDropdownItems().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.businessDataService.setCountries(res.data);
        this.businessDataService.setLeadSourceTypes(res.data);
        this.businessDataService.setAccountSizes(res.data);
        this.businessDataService.setAccountStages(res.data);
        this.businessDataService.setStatus(res.data);
        this.businessDataService.setCurrencies(res.data);
        this.businessDataService.setEntities(res.data);
        this.businessDataService.setIndustries(res.data);
        return;
      }
      this.toastService.error(res.message);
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
    this.detail?.testimonial.forEach((item) => {
      this.testimonial.push(
        this.fb.group({
          platform: [item.platform],
          link: [item.link],
        }),
      );
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}

  addTestimonial() {
    this.testimonial.push(
      this.fb.group({
        name: [''],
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
}
