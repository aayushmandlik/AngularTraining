// src/app/logging.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  
 console.log('Intercepted request to:', req.url);
 return next(req);



};
