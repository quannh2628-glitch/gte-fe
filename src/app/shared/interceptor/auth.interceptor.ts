import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingService } from '@service/loading.service';
import { LocalStorageService } from '@service/local-storage.service';
import { catchError, finalize, Observable, of, throwError } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  totalRequests = 0;
  completeRequests = 0;

  constructor(
    private router: Router,
    private loader: LoadingService,
    private localStorageService: LocalStorageService,
  ) {}

  private handleAuthError(req: any, err: HttpErrorResponse): Observable<any> {
    this.loader.hide();

    if (err.status === 401 || err.status === 400) {
      this.localStorageService.removeUser();
      void this.router.navigate(['/auth/login']);
      return of(err.error);
    }
    return throwError(err);
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.startsWith('assets/icon')) {
      return next.handle(req);
    }

    const ignoreLoader = req.headers.get('X-Ignore-Loader') === 'true';

    req = req.clone({
      headers: req.headers.delete('X-Ignore-Loader'),
    });

    const token = this.localStorageService.getJWTToken();
    if (!token) {
      this.router.navigate(['/auth/login']);
    }
    const requestHeader = {
      Authorization: `Bearer ${token}`,
      'x-header-timezone': String(-new Date().getTimezoneOffset() / 60),
    };
    req = req.clone({
      setHeaders: requestHeader,
    });
    if (!ignoreLoader) {
      this.loader.show();
      this.totalRequests++;
    }
    return next.handle(req).pipe(
      catchError((x) => this.handleAuthError(req, x)),
      finalize(() => {
        if (!ignoreLoader) {
          this.completeRequests++;
          if (this.completeRequests === this.totalRequests) {
            setTimeout(() => this.loader.hide(), 200);
            this.totalRequests = 0;
            this.completeRequests = 0;
          }
        }
      }),
    );
  }
}
