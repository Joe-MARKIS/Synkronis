import {isPlatformBrowser} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {computed, inject, Injectable, PLATFORM_ID, signal} from '@angular/core';
import {initializeApp, getApp, getApps, FirebaseApp} from 'firebase/app';
import {Analytics, getAnalytics, isSupported} from 'firebase/analytics';
import {
  Auth,
  getAuth,
  GoogleAuthProvider,
  onIdTokenChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {firstValueFrom} from 'rxjs';
import firebaseConfig from '../../../../firebase-applet-config.json';
import {AdminUserRecord} from '../models/cms.models';

@Injectable({providedIn: 'root'})
export class FirebaseAuthService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly http = inject(HttpClient);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private app: FirebaseApp | null = null;
  private auth: Auth | null = null;
  private analytics: Analytics | null = null;
  private provider: GoogleAuthProvider | null = null;
  private readonly customSessionActive = signal<boolean>(false);

  readonly firebaseUser = signal<User | null>(null);
  readonly idToken = signal<string | null>(null);
  readonly adminProfile = signal<AdminUserRecord | null>(null);
  readonly authReady = signal<boolean>(false);
  readonly authError = signal<string | null>(null);
  readonly isSigningIn = signal<boolean>(false);

  readonly isAuthenticated = computed(
    () => Boolean(this.idToken() && this.adminProfile()),
  );

  constructor() {
    if (this.isBrowser) {
      this.initFirebase();
    } else {
      this.authReady.set(true);
    }
  }

  private initFirebase(): void {
    try {
      this.app = getApps().length ? getApp() : initializeApp(firebaseConfig);
      this.auth = getAuth(this.app);
      this.provider = new GoogleAuthProvider();
      if (firebaseConfig.measurementId) {
        void isSupported()
          .then((supported) => {
            if (supported && this.app && !this.analytics) {
              this.analytics = getAnalytics(this.app);
            }
          })
          .catch(() => undefined);
      }

      onIdTokenChanged(this.auth, async (user) => {
        this.firebaseUser.set(user);
        if (user) {
          try {
            const token = await user.getIdToken();
            this.customSessionActive.set(false);
            this.idToken.set(token);
            await this.verifyAdminSession(token);
          } catch {
            if (!this.customSessionActive()) {
              this.idToken.set(null);
              this.adminProfile.set(null);
            }
          }
        } else if (!this.customSessionActive()) {
          this.idToken.set(null);
          this.adminProfile.set(null);
        }
        this.authReady.set(true);
      });
    } catch (err) {
      console.error('Firebase client init error:', err);
      this.authReady.set(true);
    }
  }

  private async verifyAdminSession(token: string): Promise<boolean> {
    try {
      const res = await firstValueFrom(
        this.http.get<{admin: AdminUserRecord}>('/api/admin/me', {
          headers: {Authorization: `Bearer ${token}`},
        }),
      );
      this.adminProfile.set(res.admin);
      this.authError.set(null);
      return true;
    } catch (err: unknown) {
      this.adminProfile.set(null);
      const httpErr = err as {error?: {error?: string}};
      this.authError.set(
        httpErr?.error?.error ||
          'This Google account does not have administrator access.',
      );
      return false;
    }
  }

  async checkAuthStatus(): Promise<{claimed: boolean}> {
    try {
      return await firstValueFrom(
        this.http.get<{claimed: boolean}>('/api/admin/auth-status'),
      );
    } catch {
      return {claimed: true};
    }
  }

  async signInWithCredentials(username: string, passcode: string): Promise<boolean> {
    this.isSigningIn.set(true);
    this.authError.set(null);
    try {
      const res = await firstValueFrom(
        this.http.post<{token: string; admin: AdminUserRecord}>('/api/admin/login', {
          username,
          passcode,
        }),
      );
      this.customSessionActive.set(true);
      this.idToken.set(res.token);
      this.adminProfile.set(res.admin);
      this.authReady.set(true);
      return true;
    } catch (err: unknown) {
      const httpErr = err as {error?: {error?: string}};
      this.authError.set(httpErr?.error?.error || 'Identifiant ou code incorrect.');
      return false;
    } finally {
      this.isSigningIn.set(false);
    }
  }

  async setupInitialAdmin(username: string, passcode: string): Promise<boolean> {
    this.isSigningIn.set(true);
    this.authError.set(null);
    try {
      const res = await firstValueFrom(
        this.http.post<{token: string; admin: AdminUserRecord}>('/api/admin/setup', {
          username,
          passcode,
        }),
      );
      this.customSessionActive.set(true);
      this.idToken.set(res.token);
      this.adminProfile.set(res.admin);
      this.authReady.set(true);
      return true;
    } catch (err: unknown) {
      const httpErr = err as {error?: {error?: string}};
      this.authError.set(httpErr?.error?.error || 'Initial setup failed.');
      return false;
    } finally {
      this.isSigningIn.set(false);
    }
  }

  async signInWithGoogle(): Promise<boolean> {
    if (!this.isBrowser || !this.auth || !this.provider) return false;
    this.isSigningIn.set(true);
    this.authError.set(null);
    try {
      const cred = await signInWithPopup(this.auth, this.provider);
      const token = await cred.user.getIdToken();
      this.customSessionActive.set(false);
      this.idToken.set(token);
      const ok = await this.verifyAdminSession(token);
      if (!ok) {
        await signOut(this.auth);
        this.idToken.set(null);
      }
      return ok;
    } catch (err: unknown) {
      const e = err as {code?: string; message?: string};
      if (e?.code === 'auth/popup-closed-by-user') {
        this.authError.set('Connexion annulée avant la fin.');
      } else if (e?.code === 'auth/unauthorized-domain') {
        const host = this.isBrowser ? window.location.hostname : '';
        this.authError.set(
          `Domaine non autorisé dans Firebase Console (${host}). Ajoutez-le dans Authentication > Settings > Authorized domains, ou utilisez l’identifiant administrateur.`,
        );
      } else {
        this.authError.set(e?.message || 'Impossible de se connecter avec Google.');
      }
      return false;
    } finally {
      this.isSigningIn.set(false);
    }
  }

  async refreshToken(): Promise<string | null> {
    if (this.customSessionActive()) {
      return this.idToken();
    }
    if (!this.firebaseUser()) return null;
    const token = await this.firebaseUser()!.getIdToken(true);
    this.idToken.set(token);
    return token;
  }

  async signOutAdmin(): Promise<void> {
    this.customSessionActive.set(false);
    if (this.isBrowser && this.auth && this.firebaseUser()) {
      await signOut(this.auth);
    }
    this.idToken.set(null);
    this.adminProfile.set(null);
    this.authError.set(null);
  }
}
