import { Injectable } from '@angular/core';
import { CrudService } from '@service/crud-service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SupplierProductionInfoService implements CrudService {
  getAll(): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getPage(body: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  getById(id: string | number): Observable<any> {
    throw new Error('Method not implemented.');
  }

  create(body: any, opt?: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  update(id: string | number, item: any): Observable<any> {
    throw new Error('Method not implemented.');
  }

  delete(id: string): Observable<any> {
    throw new Error('Method not implemented.');
  }
}
