import {isPlatformBrowser} from '@angular/common';
import {inject, PLATFORM_ID} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {FirebaseAuthService} from '../services/firebase-auth';

export const adminAuthGuard: CanActivateFn = async () => {
  const platformId = inject(PLATFORM_ID);
  const auth = inject(FirebaseAuthService);
  const router = inject(Router);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  // Wait briefly for Firebase Auth listener initialization if needed
  let waited = 0;
  while (!auth.authReady() && waited < 3000) {
    await new Promise((r) => setTimeout(r, 50));
    waited += 50;
  }

  if (auth.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/admin/login']);
};
