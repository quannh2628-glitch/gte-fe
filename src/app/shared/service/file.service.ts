import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  constructor(private http: HttpService) {}

  uploadFile(type: string, folder: string, objectId: string, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`files/upload?type=${type}&folder=${folder}&objectId=${objectId}`, formData);
  }

  deleteFile(id: string) {
    return this.http.delete(`files/${id}`);
  }

  downloadFile(id: string) {
    return this.http.get(`files/download/${id}`, {
      responseType: 'blob',
    });
  }
}
