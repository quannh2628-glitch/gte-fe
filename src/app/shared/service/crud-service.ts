import { Observable } from 'rxjs';

export abstract class CrudService {
  abstract getAll(): Observable<any>;
  abstract getById(id: string): Observable<any>;
  abstract create(body: any): Observable<any>;
  abstract update(id: string, item: any): Observable<any>;
  abstract delete(id: string): Observable<any>;
}
