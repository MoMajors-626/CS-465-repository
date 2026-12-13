// Functional interceptor adapted for the current Angular version.
// Source: Angular. (n.d.). Intercepting requests and responses.
// https://angular.dev/guide/http/interceptors
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { Authentication } from '../services/authentication';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  
  // Get authentication service
  const authenticationService = inject(Authentication);

  // Check if this is a login or register request
  const isAuthAPI =
    req.url.includes('/login') ||
    req.url.includes('/register');

  // Add JWT when logged in
  if (authenticationService.isLoggedIn() && !isAuthAPI) {
    const token = authenticationService.getToken();

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authReq);
  }

  // Send request without a token
  return next(req);
};
