import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogSize } from '@enum/dialog.size';
import { OptionModel } from '@model/base/option.model';
import { BankAccountModel } from '@model/company-data/bank-account.model';
import { EntityModel } from '@model/company-data/entity.model';
import { AppService } from '@service/app.service';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { EntityService } from '@service/entity.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';

@Component({
  selector: 'app-entity-bank-info-form',
  templateUrl: './entity-bank-info-form.component.html',
  styleUrl: './entity-bank-info-form.component.scss',
})
export class EntityBankInfoFormComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Input() item?: EntityModel;
  @Output() visibleChange = new EventEmitter();
  mForm: FormGroup;
  detail?: BankAccountModel;
  submitted = false;
  currencyList: OptionModel[] = [];
  buttonType = ButtonType;
  dialogSize = DialogSize;

  get bankInfoList() {
    return this.mForm.get('bankInfoList') as FormArray;
  }

  constructor(
    private fb: FormBuilder,
    private appService: AppService,
    private entityService: EntityService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
  ) {
    this.mForm = this.fb.group({
      bankInfoList: this.fb.array([]),
    });
  }

  onAddNewBankInfo() {
    this.bankInfoList.push(
      this.fb.group({
        id: [''],
        beneficiaryName: ['', [Validators.required]],
        accountNumber: ['', [Validators.required]],
        currencyId: ['', Validators.required],
        bankName: ['', [Validators.required]],
        bankAddress: ['', [Validators.required]],
        swiftCode: ['', [Validators.required]],
        isDefault: [false],
        note: [''],
      }),
    );
  }

  ngOnInit(): void {
    this.appService.currencyList$.subscribe((res) => {
      if (res) {
        this.currencyList = res;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { item } = changes;
    if (item && item.currentValue) {
      this.entityService.getBankInfo(this.item!.id!).subscribe((res) => {
        if (res.succeeded) {
          if (res.data?.length == 0) {
            this.onAddNewBankInfo();
            return;
          } else {
            (res.data || []).forEach((item: BankAccountModel) => {
              this.bankInfoList.push(
                this.fb.group({
                  id: [item.id],
                  beneficiaryName: [item.beneficiaryName, [Validators.required]],
                  accountNumber: [item.accountNumber, [Validators.required]],
                  currencyId: [item.currencyId, Validators.required],
                  bankName: [item.bankName, [Validators.required]],
                  bankAddress: [item.bankAddress, [Validators.required]],
                  swiftCode: [item.swiftCode, [Validators.required]],
                  isDefault: [item.isDefault],
                  note: [item.note],
                }),
              );
            });
            this.detail = res.data;
          }
        }
      });
    }
  }

  onSave() {
    this.submitted = true;
    let formArrInvalid = false;
    this.bankInfoList.controls.forEach((item) => {
      if (item.invalid) {
        formArrInvalid = true;
      }
    });
    if (formArrInvalid) {
      return;
    }
    const data = this.mForm.value;
    this.entityService
      .createBankInfo({
        entityId: this.item!.id!,
        bankInfo: data.bankInfoList,
      })
      .subscribe((res) => {
        if (res.succeeded) {
          this.toastService.success('Bank Info is updated!');
          this.visibleChange.emit(false);
          return;
        }
        this.toastService.responseError(res);
      });
  }

  onClose() {
    console.log(this.detail, this.mForm.value.bankInfoList);
    if (
      _.isEqual(
        this.detail,
        (this.mForm?.value?.bankInfoList || []).map((item: BankAccountModel) => {
          return {
            ...item,
            entityId: this.item!.id!,
          };
        }),
      )
    ) {
      this.visibleChange.emit(false);
      return;
    }
    this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.visibleChange.emit(false);
      }
    });
  }

  onRemoveBankInfo(idx: number) {
    this.bankInfoList.removeAt(idx);
  }
}
