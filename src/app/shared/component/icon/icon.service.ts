import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { catchError, map, Observable, of, shareReplay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class IconService {
  private cache: Map<string, Observable<SafeHtml>> = new Map();

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer,
  ) {}

  getIcon(name: string): Observable<SafeHtml> {
    const path = `assets/icon/${name}.svg`;

    if (this.cache.has(path)) {
      return this.cache.get(path)!;
    }

    const request$ = this.http.get(path, { responseType: 'text' }).pipe(
      map((svgText) => this.sanitizer.bypassSecurityTrustHtml(svgText)),
      catchError((err) => {
        console.error(`Failed to load icon: ${path}`, err);
        return of('');
      }),
      shareReplay(1),
    );

    this.cache.set(path, request$);
    return request$;
  }
}
