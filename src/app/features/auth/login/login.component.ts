import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  styles: [`
    .auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f8fafc; padding: 20px; }
    .auth-card { background: white; width: 100%; max-width: 450px; border-radius: 24px; padding: 48px; box-shadow: 0 20px 50px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
    .input-group { margin-bottom: 24px; }
    .input-label { display: block; font-size: 13px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; margin-left: 4px; }
    .auth-input { width: 100%; padding: 14px 20px; border-radius: 12px; border: 2px solid #f1f5f9; outline: none; transition: all 0.2s; font-size: 15px; font-weight: 600; color: #1e293b; background: #f8fafc; }
    .auth-input:focus { border-color: #4f46e5; background: white; box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1); }
    .btn-auth { width: 100%; background: #4f46e5; color: white; border: none; padding: 16px; border-radius: 14px; font-weight: 800; font-size: 16px; cursor: pointer; transition: all 0.3s; margin-top: 12px; box-shadow: 0 10px 20px rgba(79, 70, 229, 0.2); }
    .btn-auth:hover { background: #4338ca; transform: translateY(-1px); box-shadow: 0 12px 24px rgba(79, 70, 229, 0.3); }
    .btn-auth:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
  `],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div style="text-align: center; margin-bottom: 40px;">
          <div style="width: 48px; height: 48px; background: #4f46e5; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: 0 8px 16px rgba(79, 70, 229, 0.3);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
          </div>
          <h2 style="font-size: 28px; font-weight: 900; color: #1a202c; letter-spacing: -0.5px;">Bon retour</h2>
          <p style="color: #64748b; font-weight: 600; margin-top: 8px;">Connectez-vous à RHConnect</p>
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="input-group">
            <label class="input-label">Email professionnel</label>
            <input 
              type="email" 
              name="email" 
              [(ngModel)]="credentials.email" 
              required
              class="auth-input"
              placeholder="nom@entreprise.com"
            >
          </div>

          <div class="input-group">
            <label class="input-label">Mot de passe</label>
            <input 
              type="password" 
              name="password" 
              [(ngModel)]="credentials.password" 
              required
              class="auth-input"
              placeholder="••••••••"
            >
          </div>

          <button 
            type="submit" 
            [disabled]="loginForm.invalid || loading"
            class="btn-auth"
          >
            <span *ngIf="!loading">Se connecter</span>
            <span *ngIf="loading" style="display: flex; align-items: center; justify-content: center; gap: 10px;">
              <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10" stroke-opacity="0.2"></circle><path d="M12 2a10 10 0 0 1 10 10"></path></svg>
              Connexion...
            </span>
          </button>
        </form>

        <div style="margin-top: 32px; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 24px;">
          <p style="color: #64748b; font-weight: 600; font-size: 14px;">
            Nouveau sur la plateforme ? 
            <a routerLink="/auth/register" style="color: #4f46e5; text-decoration: none; font-weight: 800; margin-left: 4px;">Créer un compte</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = { email: '', password: '' };
  loading = false;

  onSubmit() {
    this.loading = true;
    this.authService.login(this.credentials).subscribe({
      next: (user) => {
        const isAdmin = user.roles.includes('ADMIN') || user.roles.includes('ROLE_ADMIN');
        if (isAdmin) {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.loading = false;
        alert('Erreur de connexion : ' + (err.error?.message || 'Identifiants invalides'));
      }
    });
  }
}
