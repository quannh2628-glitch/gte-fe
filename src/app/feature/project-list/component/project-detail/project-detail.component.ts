import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ButtonType } from '@enum/button.type';
import { DialogMode, DialogSize } from '@enum/dialog.enum';
import { RoleEnum } from '@enum/permission.enum';
import { SizeEnum } from '@enum/size.enum';
import { ActBtnCancel, ActBtnSave, ActionButtonModel } from '@model/base/action-button.model';
import { ApiResponseModel } from '@model/base/api-response.model';
import { UserModel } from '@model/base/user.model';
import { ToastService } from '@service/toast.service';
import { DatetimeHelper } from '../../../../shared/helper/datetime.helper';
import { AppState } from '../../../../shared/state/app.state';
import { ProjectModel, ProjectTableModel } from '../../model/project-table.model';
import { ProjectService } from '../../service/project.service';
import { WorkflowDataService } from '../../service/workflow-data.service';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnChanges {
  @Input() visible = false;
  @Input() leadId?: string;
  @Input() selectedTab = 1;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() reload = new EventEmitter<void>();
  dialogSize = DialogSize;
  dialogMode = DialogMode;
  buttonType = ButtonType;
  pDateFormat = DatetimeHelper.P_DATE_FORMAT;
  mForm!: FormGroup;
  submitted = false;
  actionList: ActionButtonModel[] = [
    { ...ActBtnSave, command: () => this.onSave() },
    { ...ActBtnCancel, command: () => this.onClose() },
  ];
  user!: UserModel;
  project!: ProjectTableModel;
  projectDetail!: ProjectModel;
  constructor(
    private appState: AppState,
    private projectService: ProjectService,
    private toastService: ToastService,
    private workflowDataService: WorkflowDataService,
  ) {
    this.user = this.appState.profile()!;
    this.project = this.workflowDataService.project!;
    this.getProjectDetail();
  }
  sizeEnum = SizeEnum;
  ngOnChanges(changes: SimpleChanges): void {}

  getProjectDetail() {
    this.projectService.getById(this.project!.id).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        this.projectDetail = res.data as ProjectModel;
        this.workflowDataService.setProjectDetail(this.projectDetail);
        return;
      }
      this.toastService.responseError(res);
    });
  }
  onClose() {
    this.visibleChange.emit(false);
    this.reload.emit();
  }

  onSave() {}

  onChangeTab($event: MouseEvent, number: number) {}

  get canViewWorkflow() {
    const roles = this.user.roles;
    if (roles.includes(RoleEnum.ADMIN) || roles.includes(RoleEnum.BOM) || roles.includes(RoleEnum.ACC)) {
      return true;
    }
    if (this.projectDetail) {
      const isSale = this.projectDetail.saleId == this.user.id;
      const isPM = !!this.projectDetail.pMs.find((pm) => pm.staffId === this.user.id);
      const isAM = !!this.projectDetail.aMs.find((am) => am.staffId === this.user.id);
      if (isSale || isPM || isAM || isPM) {
        return true;
      }
    }
    return false;
  }
}
