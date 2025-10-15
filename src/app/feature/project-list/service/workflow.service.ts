import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';
import { ProjectLangPairModel } from '../model/workflow.model';

@Injectable({
  providedIn: 'root',
})
export class WorkflowService {
  constructor(private http: HttpService) {}

  getLanguagePairs(projectId: string) {
    return this.http.get(`workflow/language-pairs/${projectId}`);
  }

  getPreviousTask(projectId: string, sourceLanguage: number, targetLanguage: number) {
    return this.http.get(`workflow/all-previous-task/${projectId}?SourceLanguage=${sourceLanguage}&TargetLanguage=${targetLanguage}`);
  }

  // getTask(projectId: string, sourceLanguage: number, targetLanguage: number) {
  //   return this.http.get(`workflow/tasks-by-project/${projectId}?SourceLanguage=${sourceLanguage}&TargetLanguage=${targetLanguage}`);
  // }

  getAllTask() {
    return this.http.get(`task-type/all`);
  }
  getWorkflowList() {
    return this.http.get(`workflow/workflow-templates`);
  }

  saveWorkflow(projectId: string, workflowTemplateId: any, sourceLanguage: number, targetLanguage: number) {
    return this.http.post(`workflow/project-workflow`, {
      projectId,
      workflowTemplateId,
      sourceLanguage,
      targetLanguage,
    });
  }

  addTask(body: any) {
    return this.http.post(`workflow`, body);
  }

  getPage(body: any) {
    return this.http.get(
      `workflow/tasks-by-project/${body.projectId}?SourceLanguage=${body.sourceLanguage}&TargetLanguage=${body.targetLanguage}&PageNumber=${body.pageNumber}&PageSize=${body.pageSize}`,
    );
  }

  duplicateTask(id: string) {
    return this.http.post(`workflow/duplicate/${id}`);
  }

  getById(id: string) {
    return this.http.get(`workflow/${id}`);
  }

  getDropdownForEdit(id: string) {
    return this.http.get(`workflow/dropdown-items-for-edit-task/${id}`);
  }

  quickSearchSupplier(query: string) {
    return this.http.get(`workflow/quick-search-supplier?SearchText=${query}`, {
      headers: new HttpHeaders({
        'X-Ignore-Loader': 'true',
      }),
    });
  }
  serviceBySupplierAndLangPair(supplierId: string, sourceLang: number, targetLang: number) {
    return this.http.get(
      `workflow/services-by-supplier-and-language-pair/${supplierId}?SourceLanguage=${sourceLang}&TargetLanguage=${targetLang}`,
      {
        headers: new HttpHeaders({
          'X-Ignore-Loader': 'true',
        }),
      },
    );
  }

  fuzyMode(serviceId: string, workflowId: string) {
    return this.http.get(`workflow/fuzzy-mode?TranslatorProductionId=${serviceId}&&WorkflowId=${workflowId}`);
  }

  uploadTaskFile(id: string, formData: FormData) {
    return this.http.put(`workflow/upload-task-file/${id}`, formData);
  }

  updateTask(id: string, body: any) {
    return this.http.put(`workflow/${id}`, body);
  }

  assignTask(id: string, body: any) {
    return this.http.put(`workflow/assign-task/${id}`, body);
  }

  seHoEmail(formData: FormData) {
    return this.http.post(`workflow/send-ho-email`, formData);
  }

  removeSupplier(id: string) {
    return this.http.post(`workflow/remove-supplier-from-task/${id}`);
  }

  acceptTaskByPM(id: string) {
    return this.http.post(`workflow/accept-task-by-pm/${id}`);
  }

  abortTask(id: string, isAborted: boolean) {
    return this.http.put(`workflow/abort-task/${id}?isAbort=${isAborted}`);
  }

  deadlinesByTask(id: string) {
    return this.http.get(`workflow/task-deadlines-delivery-files/${id}`);
  }

  deleteTask(id: string) {
    return this.http.delete(`workflow/${id}`);
  }

  allTaskCodesByLanguagePair(id: string, sourceLanguage: number, targetLanguage: number) {
    return this.http.get(
      `workflow/all-task-codes-by-language-pair?ProjectId=${id}&SourceLanguage=${sourceLanguage}&TargetLanguage=${targetLanguage}`,
    );
  }

  duplicateLangPair(
    checkLangPairs: ProjectLangPairModel[],
    checkTasks: {
      id: string;
      code: string;
      checked?: boolean;
    }[],
  ) {
    const body = {
      languagePairs: checkLangPairs.map((item: any) => ({ sourceLanguage: item.sourceLanguage, targetLanguage: item.targetLanguage })),
      taskIds: checkTasks.map((item: any) => item.id),
    };
    return this.http.post(`workflow/duplicate-language-pair`, body);
  }

  updateAutoForward(id: string) {
    return this.http.post(`workflow/set-autoforward/${id}`);
  }

  taskLogs(id: string) {
    return this.http.get(`workflow/task-logs/${id}`);
  }
}
