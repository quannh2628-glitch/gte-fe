import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { PermissionEnum } from '@enum/permission.enum';
import { ClientTableModel } from '@model/client/client.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { Tab } from 'primeng/tabs';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { ClientBusinessFormComponent } from '../client-business-form/client-business-form.component';
import { ClientGeneralFormComponent } from '../client-general-form/client-general-form.component';
import { ClientInvoicingFormComponent } from '../client-invoicing-form/client-invoicing-form.component';
import { ClientProductionFormComponent } from '../client-production-form/client-production-form.component';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
})
export class ClientFormComponent implements OnInit, AfterViewInit {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  @ViewChild(ClientGeneralFormComponent) generalTab!: ClientGeneralFormComponent;
  @ViewChild(ClientBusinessFormComponent) businessTab!: ClientBusinessFormComponent;
  @ViewChild(ClientProductionFormComponent) productionTab!: ClientProductionFormComponent;
  @ViewChild(ClientInvoicingFormComponent) invoicingTab!: ClientInvoicingFormComponent;
  @ViewChild('tab') tab!: Tab;
  dialogSize = DialogSize;
  selectedTab = 1;
  permissionEnum = PermissionEnum;

  constructor(private confirmService: ConfirmDialogService) {}

  ngAfterViewInit(): void {
    this.tab && this.tab.value.set(1);
  }

  ngOnInit(): void {}

  onChangeTab(event: any, newIndex: number) {
    event.preventDefault();
    event.stopPropagation();
    switch (this.selectedTab) {
      case 1:
        if (this.generalTab._isChanged()) {
          this.tab.value.set(this.selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this.selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      case 2:
        if (this.businessTab._isChanged()) {
          this.tab.value.set(this.selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this.selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      case 3:
        if (this.productionTab._isChanged()) {
          this.tab.value.set(this.selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this.selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      case 4:
        if (this.invoicingTab._isChanged()) {
          this.tab.value.set(this.selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this.selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      default:
        break;
    }
  }

  hasPermission(per: string): boolean {
    return CommonHelper.hasPermission([per]);
  }

  onClose() {
    switch (this.selectedTab) {
      case 1:
        if (this.generalTab._isChanged()) {
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.closeAndReload();
              return;
            }
          });
          return;
        }
        this.closeAndReload();
        break;
      case 2:
        if (this.businessTab._isChanged()) {
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.closeAndReload();
              return;
            }
          });
          return;
        }
        this.closeAndReload();
        break;
      case 3:
        if (this.productionTab._isChanged()) {
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.closeAndReload();
              return;
            }
          });
          return;
        }
        this.closeAndReload();
        break;
      case 4:
        if (this.invoicingTab._isChanged()) {
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this.closeAndReload();
              return;
            }
          });
          return;
        }
        this.closeAndReload();
        break;
      default:
        break;
    }
  }

  closeAndReload() {
    this.reload.emit(true);
    this.visibleChange.emit(false);
  }
}
