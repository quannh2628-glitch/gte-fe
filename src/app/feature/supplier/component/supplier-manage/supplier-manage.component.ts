import { AfterContentInit, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AvailabilityEnum, ProductAvailability } from '@enum/availability.enum';
import { ButtonType } from '@enum/button.type';
import { PermissionEnum, RoleEnum } from '@enum/permission.enum';
import { ApiResponseModel } from '@model/base/api-response.model';
import { TableColumModel } from '@model/base/table-colum.model';
import { UserModel } from '@model/base/user.model';
import { ConfirmDialogService } from '@service/confirm-dialog.service';
import { ToastService } from '@service/toast.service';
import { CommonHelper } from '../../../../shared/helper/common.helper';
import { AppState } from '../../../../shared/state/app.state';
import { SupplierTableColumns } from '../../config/supplier-table.config';
import { SupplierTableModel } from '../../model/supplier-table.model';
import { CreateDropdownService } from '../../resolver/create-dropdown.service';
import { EditDropdownService } from '../../resolver/edit-dropdown.service';
import { FeedbackDropdownService } from '../../resolver/feedback-dropdown.service';
import { FilterDropdownService } from '../../resolver/filter-dropdown.service';
import { ProductionDropdownService } from '../../service/production-dropdown.service';
import { SupplierService } from '../../service/supplier.service';
import { TestResultDropdownService } from '../../service/test-result-dropdown.service';
import { ManageFilterComponent } from '../manage-filter/manage-filter.component';

@Component({
  selector: 'app-supplier-manage',
  templateUrl: './supplier-manage.component.html',
  styleUrl: './supplier-manage.component.scss',
  providers: [
    FilterDropdownService,
    CreateDropdownService,
    EditDropdownService,
    TestResultDropdownService,
    ProductionDropdownService,
    FeedbackDropdownService,
  ],
})
export class SupplierManageComponent implements OnInit, AfterContentInit {
  columns: TableColumModel[] = SupplierTableColumns;
  data: SupplierTableModel[] = [];
  selectedItem?: SupplierTableModel;
  pageSize = 10;
  first = 0;
  totalRecords = 0;
  filter: any = null;

  buttonType = ButtonType;
  showSupplierForm = false;
  showEditForm = false;
  showActivateForm = false;
  showViewForm = false;
  showFeedback = false;
  showSendEmail = false;
  availabilityEnum = AvailabilityEnum;
  permissionEnum = PermissionEnum;

  user?: UserModel;
  body: any = {};
  @ViewChild('fullName', { static: true }) fullNameTemplate!: TemplateRef<any>;
  @ViewChild(ManageFilterComponent) filterComponent?: ManageFilterComponent;

  constructor(
    private supplierService: SupplierService,
    private toastService: ToastService,
    private confirmService: ConfirmDialogService,
    private activatedRoute: ActivatedRoute,
    public filterDropdownService: FilterDropdownService,
    public createDropdownService: CreateDropdownService,
    public editDropdownService: EditDropdownService,
    public testResultDropdownService: TestResultDropdownService,
    public productionDropdownService: ProductionDropdownService,
    public feedbackDropdownService: FeedbackDropdownService,
    private appState: AppState,
  ) {
    this.user = this.appState.profile()!;
    const filterDropdown = this.activatedRoute.snapshot.data['filterDropdown'];
    this.filterDropdownService.setFilter(filterDropdown);
    const createDropdown = this.activatedRoute.snapshot.data['createDropdown'];
    this.createDropdownService.setFilter(createDropdown);
    const editDropdown = this.activatedRoute.snapshot.data['editDropdown'];
    this.editDropdownService.setFilter(editDropdown);
    const testResultDropdown = this.activatedRoute.snapshot.data['testResultDropdown'];
    this.testResultDropdownService.setFilter(testResultDropdown);
    const productionDropdown = this.activatedRoute.snapshot.data['productionDropdown'];
    this.productionDropdownService.setDropdown(productionDropdown);
    const feedbackDropdown = this.activatedRoute.snapshot.data['feedbackDropdown'];
    this.feedbackDropdownService.setFilter(feedbackDropdown);
  }

  ngAfterContentInit(): void {
    this.columns.forEach((column) => {
      if (column.field == 'fullName') {
        column.template = this.fullNameTemplate;
      }
    });
  }

  ngOnInit(): void {}

  getByPage(event: any = null, id: string = '') {
    let body: any = {};
    if (id) {
      this.first = 0;
      body['id'] = id;
    }
    if (this.filter) {
      body = {
        ...this.filter,
      };
      if (body['supplierLevel']) {
        body['supplierLevel'] = body['supplierLevel'][0];
      }
    }
    let pageIndex = this.first / this.pageSize + 1;
    if (event) {
      this.first = event.first;
      this.pageSize = event.rows;
      pageIndex = event.first / event.rows + 1;
    }
    this.body = body;
    body['pageNumber'] = pageIndex;
    body['pageSize'] = this.pageSize;
    this.supplierService.getPage(body).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.data = res.data as SupplierTableModel[];
        this.totalRecords = res.total!;
        return;
      }
      this.toastService.responseError(res);
    });
  }

  onAdd() {
    this.selectedItem = undefined;
    this.showSupplierForm = true;
  }

  onQuickFilter(id: string) {
    this.getByPage(null, id);
  }

  onFilter(event: any) {
    this.filter = event;
    this.getByPage(null, '');
  }

  onEditSupplier(row: SupplierTableModel) {
    this.selectedItem = row;
    this.showEditForm = true;
  }

  onActivateAccount(row: SupplierTableModel) {
    this.selectedItem = row;
    this.showActivateForm = true;
  }

  getAvailabilityStr(num: number): string {
    const u = ProductAvailability.find((item) => item.value == num);
    if (u) {
      return u.label;
    }
    return '';
  }

  onSelectFullName(row: any) {
    this.selectedItem = row;
    this.showViewForm = true;
  }

  onViewSupplier(row: any) {
    this.selectedItem = row;
    this.showViewForm = true;
  }

  onSendEmail() {
    this.showSendEmail = true;
  }

  get canEditSupplier() {
    const hasPermission = CommonHelper.hasPermission([PermissionEnum.VENDOR_SUP_EDT]);
    if (!hasPermission) {
      return false;
    }
    const roles = this.user?.roles || [];
    return roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.VM);
  }

  get canActiveAccount() {
    const roles = this.user?.roles || [];
    return roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.VM);
  }

  get canAddFeedback() {
    const hasPermission = CommonHelper.hasPermission([PermissionEnum.VENDOR_FBK_VIEW]);
    if (!hasPermission) {
      return false;
    }
    const roles = this.user?.roles || [];
    return roles.includes(RoleEnum.VM) || roles.includes(RoleEnum.AM) || roles.includes(RoleEnum.PM);
  }

  get canViewDetail() {
    const hasPermission = CommonHelper.hasPermission([PermissionEnum.VENDOR_SUP_VIEW]);
    if (!hasPermission) {
      return false;
    }
    const roles = this.user?.roles || [];
    return (
      roles.includes(RoleEnum.ADMIN) ||
      roles.includes(RoleEnum.BOM) ||
      roles.includes(RoleEnum.VM) ||
      roles.includes(RoleEnum.AM) ||
      roles.includes(RoleEnum.PM) ||
      roles.includes(RoleEnum.SALES) ||
      roles.includes(RoleEnum.ACC)
    );
  }

  onAddFeedback(row: any) {
    this.selectedItem = row;
    this.showFeedback = true;
  }

  onClear() {
    this.filter = null;
    this.first = 0;
    this.getByPage();
  }
}
