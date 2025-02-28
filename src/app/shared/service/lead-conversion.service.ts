import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class LeadConversionService {
  constructor(private http: HttpService) {}

  list(year: number) {
    return this.http.get(`target/lead-conversion?Year=${year}`);
  }

  save(body: any) {
    return this.http.post('target', body);
  }
}
