import {ChangeDetectionStrategy, Component, effect, inject, OnInit, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {FirebaseAuthService} from '../../core/services/firebase-auth';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-admin-login-page',
  imports: [RouterLink, MatIconModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-[#090A0F]/80 text-[#F4F5F8] flex items-center justify-center px-4 py-12">
      <div class="w-full max-w-md space-y-8">
        <div class="text-center space-y-3">
          <div class="inline-flex items-center gap-2.5">
            <span
              class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A879FF] to-[#5C9DFF] flex items-center justify-center text-[#090A0F] font-display font-bold text-sm"
            >
              S
            </span>
            <span class="font-display font-semibold tracking-tight text-lg text-white">
              SYNKRON IS
            </span>
          </div>
          <h1 class="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Portail d’Administration
          </h1>
          <p class="text-sm text-white/60">
            {{
              claimed()
                ? 'Connectez-vous avec votre identifiant et votre code d’accès.'
                : 'Configuration initiale : définissez l’identifiant et le code administrateur.'
            }}
          </p>
        </div>

        <div class="liquid-glass rounded-2xl p-8 space-y-6">
          @if (auth.authError()) {
            <div class="rounded-xl p-3.5 bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
              {{ auth.authError() }}
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="submitCredentials()" class="space-y-4">
            <div class="space-y-1.5">
              <label for="admin-username" class="block text-xs font-medium text-white/75">
                Identifiant
              </label>
              <div class="relative">
                <input
                  id="admin-username"
                  type="text"
                  formControlName="username"
                  autocomplete="username"
                  placeholder="Entrez votre identifiant"
                  class="w-full px-4 py-3 rounded-xl bg-[#0B0C14]/90 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#A879FF]/70 transition-colors"
                />
              </div>
            </div>

            <div class="space-y-1.5">
              <label for="admin-passcode" class="block text-xs font-medium text-white/75">
                Code d’accès
              </label>
              <div class="relative">
                <input
                  id="admin-passcode"
                  [type]="showCode() ? 'text' : 'password'"
                  formControlName="passcode"
                  autocomplete="current-password"
                  placeholder="Entrez le code d’accès"
                  class="w-full pl-4 pr-11 py-3 rounded-xl bg-[#0B0C14]/90 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#5C9DFF]/70 transition-colors"
                />
                <button
                  type="button"
                  (click)="showCode.set(!showCode())"
                  [attr.aria-label]="showCode() ? 'Masquer le code' : 'Afficher le code'"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-white/55 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                >
                  <mat-icon class="!text-[18px]">{{ showCode() ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
              </div>
            </div>

            <button
              type="submit"
              [disabled]="auth.isSigningIn() || form.invalid"
              class="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl font-semibold text-sm btn-accent disabled:opacity-50 cursor-pointer"
            >
              <mat-icon class="!text-[19px]">lock_open</mat-icon>
              <span>
                {{
                  auth.isSigningIn()
                    ? 'Vérification en cours...'
                    : claimed()
                      ? 'Accéder à l’administration'
                      : 'Enregistrer et accéder'
                }}
              </span>
            </button>
          </form>

          <div class="relative flex items-center py-1">
            <div class="flex-grow border-t border-white/10"></div>
            <span class="px-3 text-[11px] uppercase tracking-wider text-white/40">ou</span>
            <div class="flex-grow border-t border-white/10"></div>
          </div>

          <button
            type="button"
            (click)="signInGoogle()"
            [disabled]="auth.isSigningIn()"
            class="w-full flex items-center justify-center gap-3 px-5 py-3 rounded-xl font-medium text-xs sm:text-sm btn-subtle-color disabled:opacity-60 cursor-pointer"
          >
            <mat-icon class="!text-[18px] text-[#5C9DFF]">verified_user</mat-icon>
            <span>Connexion avec Google</span>
          </button>

          <div class="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
            <a routerLink="/fr" class="hover:text-white transition-colors inline-flex items-center gap-1">
              <mat-icon class="!text-[15px]">arrow_back</mat-icon>
              <span>Retour au site</span>
            </a>
            <span>CMS Sécurisé</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AdminLoginPage implements OnInit {
  readonly auth = inject(FirebaseAuthService);
  private readonly router = inject(Router);

  readonly showCode = signal(false);
  readonly claimed = signal(true);

  readonly form = new FormGroup({
    username: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    passcode: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
  });

  constructor() {
    effect(() => {
      if (this.auth.isAuthenticated()) {
        void this.router.navigateByUrl('/admin/dashboard');
      }
    });
  }

  async ngOnInit(): Promise<void> {
    const status = await this.auth.checkAuthStatus();
    this.claimed.set(status.claimed);
  }

  async submitCredentials(): Promise<void> {
    if (this.form.invalid) return;
    const {username, passcode} = this.form.getRawValue();
    const ok = this.claimed()
      ? await this.auth.signInWithCredentials(username, passcode)
      : await this.auth.setupInitialAdmin(username, passcode);
    if (ok) {
      await this.router.navigateByUrl('/admin/dashboard');
    }
  }

  async signInGoogle(): Promise<void> {
    const ok = await this.auth.signInWithGoogle();
    if (ok) {
      await this.router.navigateByUrl('/admin/dashboard');
    }
  }
}
