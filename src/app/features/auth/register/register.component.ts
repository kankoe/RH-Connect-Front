import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { Role } from '../../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  styles: [`
    .auth-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f8fafc; padding: 40px 20px; }
    .auth-card { background: white; width: 100%; max-width: 500px; border-radius: 24px; padding: 48px; box-shadow: 0 20px 50px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; }
    .input-group { margin-bottom: 20px; }
    .input-label { display: block; font-size: 13px; font-weight: 800; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; margin-left: 4px; }
    .auth-input { width: 100%; padding: 12px 18px; border-radius: 12px; border: 2px solid #f1f5f9; outline: none; transition: all 0.2s; font-size: 15px; font-weight: 600; color: #1e293b; background: #f8fafc; }
    .auth-input:focus { border-color: #4f46e5; background: white; box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.1); }
    .btn-auth { width: 100%; background: #4f46e5; color: white; border: none; padding: 16px; border-radius: 14px; font-weight: 800; font-size: 16px; cursor: pointer; transition: all 0.3s; margin-top: 24px; box-shadow: 0 10px 20px rgba(79, 70, 229, 0.2); }
    .btn-auth:hover { background: #4338ca; transform: translateY(-1px); box-shadow: 0 12px 24px rgba(79, 70, 229, 0.3); }
    .btn-auth:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
    select.auth-input { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 16px center; background-size: 16px; padding-right: 48px; }
  `],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div style="text-align: center; margin-bottom: 32px;">
          <div style="width: 48px; height: 48px; background: #4f46e5; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: 0 8px 16px rgba(79, 70, 229, 0.3);">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline></svg>
          </div>
          <h2 style="font-size: 28px; font-weight: 900; color: #1a202c; letter-spacing: -0.5px;">Rejoignez-nous</h2>
          <p style="color: #64748b; font-weight: 600; margin-top: 8px;">Créez votre compte RHConnect</p>
        </div>

        <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
          <div class="input-group">
            <label class="input-label">Nom complet</label>
            <input 
              type="text" 
              name="nom" 
              [(ngModel)]="user.nom" 
              required
              class="auth-input"
              placeholder="ex: Jean Dupont"
            >
          </div>

          <div class="input-group">
            <label class="input-label">Email professionnel</label>
            <input 
              type="email" 
              name="email" 
              [(ngModel)]="user.email" 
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
              [(ngModel)]="user.password" 
              required
              class="auth-input"
              placeholder="••••••••"
            >
          </div>

          <div class="input-group">
            <label class="input-label">Votre rôle</label>
            <select 
              name="role" 
              [(ngModel)]="user.role" 
              required
              class="auth-input"
            >
              <option [value]="roles.CANDIDAT">Je suis un Candidat</option>
              <option [value]="roles.RECRUTEUR">Je suis un Recruteur</option>
              <option [value]="roles.ADMIN">Administrateur RH</option>
            </select>
          </div>

          <button 
            type="submit" 
            [disabled]="registerForm.invalid || loading"
            class="btn-auth"
          >
            <span *ngIf="!loading">Créer mon compte</span>
            <span *ngIf="loading" style="display: flex; align-items: center; justify-content: center; gap: 10px;">
              <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="10" stroke-opacity="0.2"></circle><path d="M12 2a10 10 0 0 1 10 10"></path></svg>
              Création...
            </span>
          </button>
        </form>

        <div style="margin-top: 32px; text-align: center; border-top: 1px solid #f1f5f9; padding-top: 24px;">
          <p style="color: #64748b; font-weight: 600; font-size: 14px;">
            Déjà inscrit ? 
            <a routerLink="/auth/login" style="color: #4f46e5; text-decoration: none; font-weight: 800; margin-left: 4px;">Se connecter</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  roles = Role;
  user = {
    nom: '',
    email: '',
    password: '',
    role: Role.CANDIDAT
  };
  loading = false;

  onSubmit() {
    this.loading = true;
    this.authService.register(this.user).subscribe({
      next: () => {
        alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading = false;
        alert('Erreur lors de l\'inscription : ' + (err.error?.message || 'Une erreur est survenue'));
      }
    });
  }
}
