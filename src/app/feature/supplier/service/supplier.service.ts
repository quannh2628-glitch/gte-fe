import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { HttpService } from '@service/http.service';
import { Observable } from 'rxjs';
import { DatetimeHelper } from '../../../shared/helper/datetime.helper';

@Injectable({
  providedIn: 'root',
})
export class SupplierService implements CrudService {
  constructor(private http: HttpService) {}

  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(body: any): Observable<any> {
    return this.http.post(`supplier/get-list`, body);
  }

  getById(id: string | number): Observable<any> {
    return this.http.get(`supplier/${id}`);
  }

  generalInfo(id: string | number): Observable<any> {
    return this.http.get(`supplier/general-info/${id}`);
  }

  create(body: any, opt?: any): Observable<any> {
    return this.http.post(`supplier`, body, opt);
  }

  update(id: string | number, body: any): Observable<any> {
    return this.http.put(`supplier/${id}`, body);
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getDropdownFilter() {
    return this.http.get('supplier/dropdown-items-for-filter');
  }

  getDropdownCreate() {
    return this.http.get('supplier/dropdown-items-for-create');
  }

  getDropdownEdit() {
    return this.http.get('supplier/dropdown-items-for-edit');
  }

  getDropdownTestResult() {
    return this.http.get('supplier/dropdown-items-for-test-result');
  }

  getDropdownProduction() {
    return this.http.get('supplier/dropdown-items-for-translator-production');
  }

  quickSearch(query: string) {
    return this.http.get(`supplier/quick-search?SearchText=${query}`, {
      headers: new HttpHeaders({
        'X-Ignore-Loader': 'true',
      }),
    });
  }

  getList(body: any): Observable<any> {
    return this.http.post(`supplier/get-list`, body);
  }

  uploadFile(supplierId: string, formData: FormData) {
    return this.http.put(`supplier/upload-supplier-file/${supplierId}`, formData);
  }

  download(id: string) {
    return this.http.get(`files/download/${id}`, {
      responseType: 'blob',
    });
  }

  approve(id: string, isApprove: boolean) {
    return this.http.put(`supplier/approve/${id}?isApprove=${isApprove}`);
  }

  getSupplierSendEmail(body: any) {
    return this.http.post(`supplier/send-email/get-data`, body);
  }

  sendEmail(form: any, files: any) {
    const formData = new FormData();
    const senderId = form.get('sender').value;
    formData.append('SenderId', senderId);
    form.get('to').value.forEach((i: any) => formData.append(`ToEmails`, i));
    form.get('cc').value.forEach((i: any) => formData.append(`CcEmails`, i));
    form.get('bcc').value.forEach((i: any) => formData.append(`BccEmails`, i));
    form.get('filteredBcc').value.forEach((i: any) => formData.append(`BccEmails`, i));
    const subject = form.get('subject').value;
    const content = form.get('content').value;
    formData.append('Subject', subject);
    formData.append('Content', content);
    files.forEach((f: any) => {
      formData.append('Attachments', f);
    });
    return this.http.post(`supplier/send-email`, formData);
  }

  getPerformance(id: string) {
    return this.http.get(`supplier/view-details/${id}`);
  }

  getAbsenceNotice(supplierId: string, start: Date, end: Date) {
    return this.http.get(`supplier/absence-notice/${supplierId}`, {
      params: {
        DateFrom: DatetimeHelper.dateToDateStr(start),
        DateTo: DatetimeHelper.dateToDateStr(end),
      },
    });
  }

  activateAccount(id: string) {
    return this.http.put(`supplier/active-account/${id}`);
  }

  productionInfo(id: string) {
    return this.http.get(`supplier/production-info/${id}`);
  }
}
