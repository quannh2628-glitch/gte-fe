import { Observable } from 'rxjs';

export abstract class CrudService {
  abstract getAll(): Observable<any>;

  abstract getPage(body: any): Observable<any>;

  abstract getById(id: string | number): Observable<any>;

  abstract create(body: any, opt?: any): Observable<any>;

  abstract update(id: string | number, item: any): Observable<any>;

  abstract delete(id: string): Observable<any>;
}
