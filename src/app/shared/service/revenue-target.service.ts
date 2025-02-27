import { Injectable } from '@angular/core';
import { HttpService } from '@service/http.service';

@Injectable({
  providedIn: 'root',
})
export class RevenueTargetService {
  constructor(private http: HttpService) {}

  list() {
    return this.http.get('target/revenue-target?Year=2025');
  }

  save(body: any) {
    return this.http.post('target', body);
  }
}
