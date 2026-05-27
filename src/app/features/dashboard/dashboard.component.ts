import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styles: [`
    .dashboard-wrapper { display: flex !important; min-height: 100vh; background: #f8fafc; }
    .sidebar { width: 280px; background: #0f172a; color: white; height: 100vh; position: fixed; left: 0; top: 0; display: flex !important; flex-direction: column !important; z-index: 100; box-shadow: 4px 0 25px rgba(0,0,0,0.1); }
    .nav-item { display: flex !important; align-items: center !important; gap: 12px; padding: 14px 24px; color: #94a3b8; font-weight: 600; text-decoration: none; border-radius: 14px; margin: 4px 16px; transition: all 0.2s ease; cursor: pointer; }
    .nav-item:hover { background: rgba(255,255,255,0.05); color: white; }
    .nav-item.active { background: #4f46e5; color: white; box-shadow: 0 4px 15px rgba(79, 70, 229, 0.4); }
    
    .topbar { height: 80px; background: white; border-bottom: 1px solid #edf2f7; position: fixed; left: 280px; right: 0; top: 0; z-index: 90; display: flex !important; align-items: center !important; justify-content: space-between !important; padding: 0 40px; }
    .main-content { margin-left: 280px; padding: 120px 40px 40px 40px; width: calc(100% - 280px); }

    /* Layout Grids */
    .stats-grid { display: grid !important; grid-template-columns: repeat(4, 1fr) !important; gap: 24px !important; margin-bottom: 40px !important; }
    .content-grid { display: grid !important; grid-template-columns: 2fr 1fr !important; gap: 32px !important; }

    .stat-card { background: white; padding: 24px; border-radius: 20px; border: 1px solid #edf2f7; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
    .activity-card { background: white; padding: 32px; border-radius: 24px; border: 1px solid #edf2f7; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
    .agenda-card { background: #1e293b; padding: 32px; border-radius: 24px; color: white; box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
    
    .user-avatar { width: 42px; height: 42px; background: #4f46e5; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: 900; color: white; }
    .btn-logout-container { margin-top: auto; padding: 20px 0 30px 0; border-top: 1px solid rgba(255,255,255,0.05); }
  `],
  template: `
    <div class="dashboard-wrapper">
      <!-- SIDEBAR (FIXE) -->
      <aside class="sidebar">
        <div class="p-10 flex items-center gap-3">
          <div style="width: 38px; height: 38px; background: #6366f1; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
          </div>
          <span style="font-size: 20px; font-weight: 900; color: white; letter-spacing: -0.5px;">RHConnect</span>
        </div>

        <nav style="flex-grow: 1;">
          <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            Vue d'ensemble
          </a>
          <a routerLink="/dashboard/jobs" routerLinkActive="active" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
            Offres d'emploi
          </a>
          <a routerLink="/dashboard/applications" routerLinkActive="active" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
            Candidatures
          </a>
          <a routerLink="/dashboard/interviews" routerLinkActive="active" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            Entretiens
          </a>
          <a routerLink="/dashboard/onboarding" routerLinkActive="active" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            Onboarding
          </a>
          <a routerLink="/dashboard/ai" routerLinkActive="active" class="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v8"></path><path d="M8 12h8"></path></svg>
            Module IA
          </a>
        </nav>

        <div class="btn-logout-container">
          <div (click)="onLogout()" class="nav-item" style="color: #f87171 !important;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Déconnexion
          </div>
        </div>
      </aside>

      <!-- TOPBAR (FIXE) -->
      <header class="topbar">
        <h2 style="font-size: 22px; font-weight: 900; color: #1e293b;">
          {{ isRootDashboard() ? 'Vue d\\'ensemble' : getCurrentRouteName() }}
        </h2>
        
        <div style="display: flex; align-items: center; gap: 20px;">
          <div style="text-align: right;">
            <p style="font-size: 14px; font-weight: 800; color: #1e293b; margin: 0;">{{ currentUser()?.email?.split('@')?.[0] }}</p>
            <p style="font-size: 11px; font-weight: 900; color: #4f46e5; text-transform: uppercase; margin: 0;">{{ currentUser()?.roles?.[0] }}</p>
          </div>
          <div class="user-avatar">{{ currentUser()?.email?.[0]?.toUpperCase() }}</div>
        </div>
      </header>

      <!-- MAIN CONTENT AREA -->
      <main class="main-content">
        
        <!-- MODULE ROUTER -->
        <router-outlet></router-outlet>
        
        <!-- VUE D'ENSEMBLE (CONTENU PAR DÉFAUT) -->
        <div *ngIf="isRootDashboard()">
           
           <!-- 4 CARDS GRID (FORCED HORIZONTAL) -->
           <div class="stats-grid">
              <div class="stat-card" style="border-left: 4px solid #6366f1;">
                <p style="font-size: 12px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">Offres</p>
                <h3 style="font-size: 32px; font-weight: 900; color: #1e293b; margin: 8px 0;">12</h3>
                <span style="font-size: 11px; font-weight: 700; color: #10b981;">+2 ce mois</span>
              </div>
              <div class="stat-card" style="border-left: 4px solid #10b981;">
                <p style="font-size: 12px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">Candidats</p>
                <h3 style="font-size: 32px; font-weight: 900; color: #1e293b; margin: 8px 0;">148</h3>
                <span style="font-size: 11px; font-weight: 700; color: #10b981;">+24 nouveaux</span>
              </div>
              <div class="stat-card" style="border-left: 4px solid #f59e0b;">
                <p style="font-size: 12px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">Entretiens</p>
                <h3 style="font-size: 32px; font-weight: 900; color: #1e293b; margin: 8px 0;">8</h3>
                <span style="font-size: 11px; font-weight: 700; color: #64748b;">Aujourd'hui</span>
              </div>
              <div class="stat-card" style="border-left: 4px solid #a855f7;">
                <p style="font-size: 12px; font-weight: 800; color: #94a3b8; text-transform: uppercase;">Onboarding</p>
                <h3 style="font-size: 32px; font-weight: 900; color: #1e293b; margin: 8px 0;">5</h3>
                <span style="font-size: 11px; font-weight: 700; color: #6366f1;">En cours</span>
              </div>
           </div>

           <!-- 2 COLUMNS CONTENT GRID (FORCED) -->
           <div class="content-grid">
              
              <!-- LEFT: RECENT CANDIDATES -->
              <div class="activity-card">
                <h3 style="font-size: 18px; font-weight: 900; color: #1e293b; margin-bottom: 24px;">Candidatures récentes</h3>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                  <div *ngFor="let i of [1,2,3]" style="display: flex; align-items: center; justify-content: space-between; padding: 16px; border: 1px solid #f1f5f9; border-radius: 16px;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                      <div style="width: 40px; height: 40px; background: #f1f5f9; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: 900; color: #475569;">AS</div>
                      <div>
                        <p style="font-size: 14px; font-weight: 800; color: #1e293b; margin: 0;">Alice Candidate #{{i}}</p>
                        <p style="font-size: 12px; font-weight: 700; color: #6366f1; margin: 0;">Développeur Fullstack</p>
                      </div>
                    </div>
                    <span style="padding: 4px 12px; background: #fef3c7; color: #92400e; border-radius: 8px; font-size: 10px; font-weight: 900; text-transform: uppercase;">À examiner</span>
                  </div>
                </div>
              </div>

              <!-- RIGHT: AGENDA -->
              <div class="agenda-card">
                <h3 style="font-size: 18px; font-weight: 900; color: white; margin-bottom: 24px;">Agenda RH</h3>
                <div style="display: flex; flex-direction: column; gap: 20px;">
                  <div style="padding-left: 16px; border-left: 3px solid #6366f1;">
                    <p style="font-size: 11px; font-weight: 900; color: #818cf8; text-transform: uppercase;">14:30 - Aujourd'hui</p>
                    <p style="font-size: 14px; font-weight: 700; color: white; margin: 4px 0;">Entretien Technique</p>
                    <p style="font-size: 12px; color: #94a3b8; margin: 0;">Marc Durant • Google Meet</p>
                  </div>
                  <div style="padding-left: 16px; border-left: 3px solid #475569; opacity: 0.6;">
                    <p style="font-size: 11px; font-weight: 900; color: #94a3b8; text-transform: uppercase;">10:00 - Demain</p>
                    <p style="font-size: 14px; font-weight: 700; color: white; margin: 4px 0;">Débriefing RH</p>
                    <p style="font-size: 12px; color: #94a3b8; margin: 0;">Sophie Morel • Salle Atlas</p>
                  </div>
                </div>
              </div>

           </div>
        </div>
      </main>
    </div>
  `
})
export class DashboardComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  currentUser = this.authService.currentUser;

  isRootDashboard() {
    return this.router.url === '/dashboard';
  }

  getCurrentRouteName() {
    const url = this.router.url;
    if (url.includes('jobs')) return "Offres d'emploi";
    if (url.includes('applications')) return 'Candidatures';
    if (url.includes('interviews')) return 'Entretiens';
    if (url.includes('onboarding')) return 'Onboarding';
    if (url.includes('ai')) return 'Module IA';
    return 'Tableau de bord';
  }

  onLogout() {
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
      this.authService.logout();
      this.router.navigate(['/auth/login']);
    }
  }
}
