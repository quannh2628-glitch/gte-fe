import { AfterViewInit, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { DialogSize } from '@enum/dialog.enum';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { UserModel } from '@model/base/user.model';
import { ClientModel, ClientTableModel } from '@model/client/client.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { Tabs } from 'primeng/tabs';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { AppState } from '../../../../shared/state/app.state';
import { ClientBusinessFormComponent } from '../client-business-form/client-business-form.component';
import { ClientGeneralFormComponent } from '../client-general-form/client-general-form.component';
import { ClientInvoicingFormComponent } from '../client-invoicing-form/client-invoicing-form.component';
import { ClientProductionFormComponent } from '../client-production-form/client-production-form.component';

@Component({
  selector: 'app-client-form',
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
})
export class ClientFormComponent implements OnChanges, OnInit, AfterViewInit {
  @Input() visible = false;
  @Input() item?: ClientTableModel;
  @Input() leadId?: string;
  @Input() selectedTab = 1;
  @Output() reload = new EventEmitter();
  @Output() visibleChange = new EventEmitter();

  @ViewChild(ClientGeneralFormComponent) generalTab!: ClientGeneralFormComponent;
  @ViewChild(ClientBusinessFormComponent) businessTab!: ClientBusinessFormComponent;
  @ViewChild(ClientProductionFormComponent) productionTab!: ClientProductionFormComponent;
  @ViewChild(ClientInvoicingFormComponent) invoicingTab!: ClientInvoicingFormComponent;
  @ViewChild('tab') tab!: Tabs;
  dialogSize = DialogSize;
  permissionEnum = PermissionEnum;
  generalDetail?: ClientModel;
  user!: UserModel;
  canView = false;
  canViewInvoicing = false;
  _selectedTab = -1;
  firstLoad = true;
  constructor(
    private confirmService: ConfirmDialogService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
  }
  ngOnChanges(changes: SimpleChanges): void {
    const { selectedTab } = changes;
    if (!selectedTab || !selectedTab.currentValue) {
      return;
    }
    this._checkTabPermission();
    if (this.canView) {
      if (
        (this.hasPermission(PermissionEnum.CRM_CLI_VIEW_GEN) && this.selectedTab == 1) ||
        (this.hasPermission(PermissionEnum.CRM_CLI_VIEW_BP) && this.selectedTab == 2) ||
        (this.hasPermission(PermissionEnum.CRM_CLI_VIEW_PP) && this.selectedTab == 3)
      ) {
        this._selectedTab = this.selectedTab;
        return;
      }
    }
    if (this.canViewInvoicing && this.hasPermission(PermissionEnum.CRM_CLI_VIEW_IP) && this.selectedTab == 4) {
      this._selectedTab = this.selectedTab;
      return;
    }
  }

  ngAfterViewInit(): void {
    this.tab && this.tab.value.set(1);
  }

  ngOnInit(): void {}

  onChangeTabEvent(newIndex: any): void {
    if (this.firstLoad) {
      this.firstLoad = false;
      this.onChangeTab(null, this._selectedTab);
    }
  }

  onChangeTab(event: any, newIndex: number) {
    event && event.preventDefault();
    event && event.stopPropagation();
    console.log(newIndex);
    if (this._selectedTab == -1 || !event) {
      this._selectedTab = newIndex;
      this.tab.value.set(newIndex);
      return;
    }
    switch (this._selectedTab) {
      case 1:
        if (this.generalTab._isChanged()) {
          this.tab.value.set(this._selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this._selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this._selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      case 2:
        if (this.businessTab._isChanged()) {
          this.tab.value.set(this._selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this._selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this._selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      case 3:
        if (this.productionTab._isChanged()) {
          this.tab.value.set(this._selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this._selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this._selectedTab = newIndex;
        this.tab.value.set(newIndex);
        break;
      case 4:
        if (this.invoicingTab._isChanged()) {
          this.tab.value.set(this._selectedTab);
          this.confirmService.confirmUnsave()?.subscribe((confirmed: boolean) => {
            if (confirmed) {
              this._selectedTab = newIndex;
              this.tab.value.set(newIndex);
              return;
            }
          });
          return;
        }
        this._selectedTab = newIndex;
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
    switch (this._selectedTab) {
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

  onSetGeneralDetail(event: ClientModel) {
    this.generalDetail = event;
    this._checkTabPermission();
  }

  private _checkTabPermission() {
    const roles = this.user?.roles || [];
    const userId = this.user.id;

    if (roles.includes(RoleEnum.SALES)) {
      this.canView = this.canViewInvoicing = !(
        userId !== this.generalDetail!.facingStaff1 &&
        userId !== this.generalDetail!.facingStaff2 &&
        userId !== this.generalDetail!.facingStaff3
      );
    }
    if (roles.includes(RoleEnum.AM) || roles.includes(RoleEnum.PM)) {
      this.canView = this.canViewInvoicing = !(
        userId !== this.generalDetail!.facingStaff1 &&
        userId !== this.generalDetail!.facingStaff2 &&
        userId !== this.generalDetail!.facingStaff3 &&
        userId !== this.generalDetail!.am &&
        !this.generalDetail!.pMs.includes(userId)
      );
    }
    if (roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.ADMIN)) {
      this.canView = this.canViewInvoicing = true;
    }
    if (roles.includes(RoleEnum.ACC)) {
      this.canViewInvoicing = true;
    }
    if (roles.includes(RoleEnum.PM) && this.user.hasTeamLeadPermission) {
      this.canView = this.canViewInvoicing = true;
    }
  }
}
