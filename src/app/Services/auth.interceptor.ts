import { HttpInterceptorFn } from '@angular/common/http';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('AccessToken');

  const authReq = token? req.clone({ setHeaders: { Authorization: `Bearer ${token}`} })
                      : req; // Use original request if no token

  return next(authReq).pipe(
    catchError((err: any) => {
      if (err instanceof HttpErrorResponse) {
        if (err.status === 401 || err.status === 404) {
          console.log('❌ Error status 401 or 404');
        }
      }
      return throwError(() => err); // ✅ Updated syntax
    })
  );
};
