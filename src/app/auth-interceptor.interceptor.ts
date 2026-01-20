import { Injectable } from "@angular/core";
import{
    HttpRequest,
    HttpHandler,
    HttpEvent,
    HttpInterceptor,
    HttpInterceptorFn
} from "@angular/common/http";
import { Observable } from "rxjs";
import { JitEvaluator } from "@angular/compiler";

@Injectable()
export class AuthInterceptorInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const jwt = localStorage.getItem('jwt');
    if(!jwt){
        return next.handle(request);
    }

    const requestClonada = request.clone({
      setHeaders: {
        Authorization: `Bearer ${jwt}`
      }
    });
      
    return next.handle(requestClonada );
  }
}

  export const authInterceptorProvider: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('jwt');
  console.log('Token enviado en el header Authorization:', token);
  if (!token) {
    return next(req);
  }
  const req1 = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${token}`),
  });
  return next(req1);
};


