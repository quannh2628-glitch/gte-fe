import { Injectable } from '@angular/core';
import { ProjectModel, ProjectTableModel } from '../model/project-table.model';

@Injectable()
export class WorkflowDataService {
  project?: ProjectTableModel;
  projectDetail?: ProjectModel;

  setProject(p: ProjectTableModel) {
    this.project = p;
  }
  setProjectDetail(pd: ProjectModel) {
    this.projectDetail = pd;
  }
}
