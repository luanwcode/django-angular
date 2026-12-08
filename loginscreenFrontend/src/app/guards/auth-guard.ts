
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { Api } from '../services/api';

export const authGuard: CanActivateFn = () => {
  const api = inject(Api);
  const router = inject(Router);

  const token = localStorage.getItem('access_token');

  // Se não existe token, redireciona para o login.
  if (!token) {
    return router.createUrlTree(['/login']);
  }

  // Se existe, verifica sua validade no backend.
  return api.getCurrentUser().pipe(
    map(() => true),

    catchError(error => {
      if (error.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }

      return of(router.createUrlTree(['/login']));
    })
  );
};
