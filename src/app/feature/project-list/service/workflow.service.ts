import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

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

  getTask(projectId: string, sourceLanguage: number, targetLanguage: number) {
    return this.http.get(`workflow/tasks-by-project/${projectId}?SourceLanguage=${sourceLanguage}&TargetLanguage=${targetLanguage}`);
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
}
