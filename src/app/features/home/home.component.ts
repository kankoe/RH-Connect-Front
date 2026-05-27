import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JobService } from '../../core/services/job.service';
import { ApplicationService } from '../../core/services/application.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  styles: [`
    .rh-nav-link { color: #4a5568; font-weight: 600; text-decoration: none; font-size: 15px; position: relative; padding: 10px 0; transition: color 0.2s; white-space: nowrap; }
    .rh-nav-link:hover { color: #4f46e5; }
    .rh-nav-link.active::after { content: ''; position: absolute; bottom: -5px; left: 0; width: 100%; height: 3px; background: #4f46e5; border-radius: 2px; }
    
    .rh-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
    .rh-card { background: white; border: 1px solid #edf2f7; border-radius: 16px; padding: 28px; display: flex; gap: 24px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); transition: all 0.3s ease; }
    .rh-card:hover { border-color: #4f46e5; transform: translateY(-2px); box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.1); }
    .rh-title { color: #1a202c; font-weight: 800; font-size: 1.3rem; margin: 0 0 6px 0; }
    .rh-subtitle { color: #4f46e5; font-weight: 700; font-size: 1rem; margin-bottom: 14px; }
    .rh-text { color: #4a5568; font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px; }
    .rh-tag { background: #f0f4ff; color: #4338ca; padding: 6px 14px; border-radius: 8px; font-size: 13px; font-weight: 700; }
    .rh-btn-apply { background: #4f46e5; color: white; border: none; padding: 12px 28px; border-radius: 10px; font-weight: 700; cursor: pointer; transition: background 0.2s; }
    .rh-btn-apply:hover { background: #4338ca; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(8px); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .modal-card { background: white; border-radius: 24px; padding: 40px; width: 100%; max-width: 500px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); }
  `],
  template: `
    <div class="min-h-screen flex flex-col bg-[#f7fafc]">
      
      <!-- MODAL CANDIDATURE -->
      <div *ngIf="showApplyModal" class="modal-backdrop">
        <div class="modal-card">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="width: 56px; height: 56px; background: #f0f4ff; color: #4f46e5; border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <h2 style="font-size: 24px; font-weight: 900; color: #1a202c;">Postuler : {{ selectedJob?.titre }}</h2>
            <p style="color: #64748b; font-weight: 600; margin-top: 8px;">Finalisez votre candidature en ajoutant votre CV</p>
          </div>

          <div style="margin-bottom: 24px;">
            <label style="display: block; font-size: 13px; font-weight: 800; color: #64748b; text-transform: uppercase; margin-bottom: 8px;">Lien de votre CV (PDF)</label>
            <input type="text" [(ngModel)]="cvUrl" placeholder="https://lien-vers-mon-cv.pdf" style="width: 100%; padding: 14px; border-radius: 12px; border: 2px solid #f1f5f9; outline: none; font-weight: 600;">
          </div>

          <div style="margin-bottom: 32px;">
            <label style="display: block; font-size: 13px; font-weight: 800; color: #64748b; text-transform: uppercase; margin-bottom: 8px;">Un petit mot pour le recruteur ?</label>
            <textarea [(ngModel)]="coverLetter" rows="3" placeholder="Pourquoi vous ?" style="width: 100%; padding: 14px; border-radius: 12px; border: 2px solid #f1f5f9; outline: none; font-weight: 600; resize: none;"></textarea>
          </div>

          <div style="display: flex; gap: 16px;">
            <button (click)="showApplyModal = false" style="flex: 1; padding: 14px; border-radius: 12px; border: 1px solid #e2e8f0; font-weight: 700; color: #64748b; cursor: pointer;">Annuler</button>
            <button (click)="confirmApplication()" style="flex: 2; background: #4f46e5; color: white; border: none; padding: 14px; border-radius: 12px; font-weight: 800; cursor: pointer;">Envoyer ma candidature</button>
          </div>
        </div>
      </div>

      <!-- NAVIGATION HEADER -->
      <header style="display: flex !important; align-items: center !important; justify-content: center !important; background: white; height: 80px; position: sticky; top: 0; z-index: 1000; box-shadow: 0 4px 25px rgba(0,0,0,0.1); width: 100%;">
        <div class="rh-container" style="display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: space-between !important; width: 100%;">
          
          <div style="display: flex !important; flex-direction: row !important; align-items: center !important; gap: 40px;">
            <!-- LOGO -->
            <div style="display: flex !important; flex-direction: row !important; align-items: center !important; gap: 10px; cursor: pointer;" routerLink="/">
              <div style="width: 42px; height: 42px; background: #4f46e5; border-radius: 12px; display: flex !important; align-items: center !important; justify-content: center !important; box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
              </div>
              <span style="font-size: 24px; font-weight: 900; color: #1a202c; letter-spacing: -0.8px; white-space: nowrap;">RH<span style="color: #4f46e5;">Connect</span></span>
            </div>

            <!-- MENU (UNIQUEMENT VISIBLE SI ADMIN OU PUBLIC) -->
            <nav *ngIf="isAdmin()" style="display: flex !important; flex-direction: row !important; align-items: center !important; gap: 32px; list-style: none; margin: 0; padding: 0;">
              <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="rh-nav-link">Tableau de bord</a>
              <a routerLink="/dashboard/jobs" routerLinkActive="active" class="rh-nav-link">Offres d'emploi</a>
              <a routerLink="/dashboard/applications" routerLinkActive="active" class="rh-nav-link">Candidatures</a>
            </nav>
            <nav *ngIf="!isAdmin()" style="display: flex !important; flex-direction: row !important; align-items: center !important; gap: 32px; list-style: none; margin: 0; padding: 0;">
               <a routerLink="/" class="rh-nav-link active">Offres d'emploi</a>
               <a href="#" class="rh-nav-link">Mes candidatures</a>
               <a href="#" class="rh-nav-link">Profil</a>
            </nav>
          </div>

          <!-- AUTH -->
          <div style="display: flex !important; flex-direction: row !important; align-items: center !important; gap: 24px;">
            <ng-container *ngIf="!currentUser()">
              <a routerLink="/auth/login" style="font-weight: 700; font-size: 15px; color: #4a5568; text-decoration: none; white-space: nowrap;">Connexion</a>
              <button routerLink="/auth/register" style="background: #4f46e5; color: white; border: none; padding: 12px 28px; border-radius: 12px; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3); transition: all 0.2s; white-space: nowrap;">
                S'enregistrer
              </button>
            </ng-container>
            <ng-container *ngIf="currentUser()">
               <span style="font-weight: 700; color: #1a202c;">{{ currentUser()?.email }}</span>
               <button (click)="onLogout()" style="background: #f1f5f9; color: #475569; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 700; cursor: pointer;">Déconnexion</button>
            </ng-container>
          </div>
        </div>
      </header>

      <!-- HERO SECTION -->
      <section style="background: white; padding: 100px 0 80px 0; border-bottom: 1px solid #f1f5f9; position: relative; overflow: hidden;">
        <div style="position: absolute; top: -150px; left: 50%; transform: translateX(-50%); width: 600px; height: 300px; background: rgba(79, 70, 229, 0.05); filter: blur(100px); border-radius: 50%; pointer-events: none;"></div>

        <div class="rh-container" style="position: relative; z-index: 10; text-align: center;">
          <h1 style="font-size: 64px; font-weight: 950; color: #1a202c; margin-bottom: 24px; line-height: 1.1; letter-spacing: -2px;">
            Gérez vos talents, <br>
            <span style="background: linear-gradient(to right, #4f46e5, #818cf8); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">propulsez votre entreprise.</span>
          </h1>
          <p style="font-size: 20px; color: #64748b; max-width: 700px; margin: 0 auto 48px auto; line-height: 1.6; font-weight: 500;">
            La plateforme tout-en-un pour le recrutement, le suivi des candidats et l'intégration de vos futurs collaborateurs.
          </p>
          
          <!-- Premium Search Bar -->
          <div style="max-width: 850px; margin: 0 auto; display: flex; align-items: center; background: white; padding: 10px; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.06); border: 1px solid #e2e8f0;">
            <div style="flex: 1; display: flex; align-items: center; padding: 0 24px; gap: 12px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" placeholder="Rechercher une offre, un métier..." style="width: 100%; border: none; outline: none; padding: 16px 0; font-size: 16px; font-weight: 600; color: #1e293b;">
            </div>
            <div style="width: 1px; height: 40px; background: #e2e8f0;"></div>
            <div style="flex: 1; display: flex; align-items: center; padding: 0 24px; gap: 12px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <input type="text" placeholder="Localisation..." style="width: 100%; border: none; outline: none; padding: 16px 0; font-size: 16px; font-weight: 600; color: #1e293b;">
            </div>
            <button style="background: #4f46e5; color: white; border: none; padding: 16px 40px; border-radius: 18px; font-weight: 800; font-size: 16px; cursor: pointer; transition: all 0.3s; box-shadow: 0 10px 20px rgba(79, 70, 229, 0.2);">
              Rechercher
            </button>
          </div>
        </div>
      </section>

      <!-- CONTENT SECTION -->
      <main class="rh-container" style="padding: 80px 24px; flex-grow: 1;">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 48px;">
          <div>
            <h2 style="font-size: 32px; font-weight: 900; color: #1a202c; margin-bottom: 8px; letter-spacing: -0.5px;">Offres à la une</h2>
            <div style="height: 5px; width: 60px; background: #4f46e5; border-radius: 10px;"></div>
          </div>
          <span style="color: #4f46e5; font-weight: 800; font-size: 15px; cursor: pointer; display: flex; align-items: center; gap: 8px;">
            Voir toutes les offres 
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </span>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 24px;">
          <div *ngFor="let job of featuredJobs()" class="rh-card">
            <div class="hidden sm:flex w-24 h-24 bg-indigo-50 rounded-2xl items-center justify-center text-4xl border border-indigo-100 flex-shrink-0 text-indigo-600 shadow-sm">
              💼
            </div>
            <div class="flex-1">
              <div class="flex justify-between items-start mb-2">
                <h3 class="rh-title">{{ job.titre }}</h3>
                <span class="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-[11px] font-black uppercase tracking-wider shadow-sm">Recrutement en cours</span>
              </div>
              <p class="rh-subtitle">Département Technique • {{ job.lieu }}</p>
              <div class="rh-tag-row flex gap-3 mb-6">
                <span class="rh-tag shadow-sm">{{ job.type || 'CDI' }}</span>
                <span class="rh-tag shadow-sm" *ngIf="job.salaire">💰 {{ job.salaire }}€</span>
              </div>
              <p class="rh-text line-clamp-2">{{ job.description }}</p>
              <div class="flex gap-4 pt-4 border-t border-gray-50 mt-6">
                <button (click)="applyToJob(job)" class="rh-btn-apply shadow-lg shadow-indigo-100">Postuler maintenant</button>
                <button style="background: white; border: 1px solid #e2e8f0; padding: 12px 24px; border-radius: 10px; font-weight: 700; color: #64748b; cursor: pointer;">Détails</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- PREMIUM FOOTER -->
      <footer style="background: #0f172a; color: #94a3b8; padding: 80px 0 40px 0; border-top: 1px solid #1e293b;">
        <div class="rh-container">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 48px; margin-bottom: 64px;">
            
            <!-- Brand Column -->
            <div style="grid-column: span 2;">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 24px;">
                <div style="width: 36px; height: 36px; background: #4f46e5; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                </div>
                <span style="font-size: 22px; font-weight: 900; color: white; letter-spacing: -0.5px;">RH<span style="color: #6366f1;">Connect</span></span>
              </div>
              <p style="font-size: 15px; line-height: 1.6; max-width: 320px;">
                La solution leader pour la gestion du recrutement et de l'onboarding. Connectez vos talents aux opportunités qui comptent.
              </p>
            </div>

            <!-- Links Column 1 -->
            <div>
              <h4 style="color: white; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 24px;">Candidats</h4>
              <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; font-size: 14px; font-weight: 600;">
                <li style="cursor: pointer; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94a3b8'">Toutes les offres</li>
                <li style="cursor: pointer; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94a3b8'">Mon compte</li>
              </ul>
            </div>

            <!-- Links Column 2 -->
            <div>
              <h4 style="color: white; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 24px;">Recruteurs</h4>
              <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; font-size: 14px; font-weight: 600;">
                <li style="cursor: pointer; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94a3b8'">Publier une offre</li>
                <li style="cursor: pointer; transition: color 0.2s;" onmouseover="this.style.color='white'" onmouseout="this.style.color='#94a3b8'">Espace client</li>
              </ul>
            </div>

          </div>

          <!-- Bottom Footer -->
          <div style="border-top: 1px solid #1e293b; padding-top: 32px; display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 600;">
            <p>&copy; 2026 RHConnect Technologies. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class HomeComponent implements OnInit {
  private jobService = inject(JobService);
  private appService = inject(ApplicationService);
  private authService = inject(AuthService);
  private router = inject(Router);
  
  featuredJobs = signal<any[]>([]);
  currentUser = this.authService.currentUser;
  isRealData = false;

  // Modal State
  showApplyModal = false;
  selectedJob: any = null;
  cvUrl = '';
  coverLetter = '';

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.jobService.getAllOffers().subscribe({
      next: (jobs) => {
        if (jobs && jobs.length > 0) {
          this.featuredJobs.set(jobs);
          this.isRealData = true;
        } else {
          this.setMockJobs();
          this.isRealData = false;
        }
      },
      error: () => {
        this.setMockJobs();
        this.isRealData = false;
      }
    });
  }

  isAdmin() {
    const user = this.currentUser();
    return user?.roles?.includes('ADMIN') || user?.roles?.includes('ROLE_ADMIN');
  }

  applyToJob(job: any) {
    if (!this.authService.isAuthenticated()) {
      alert('Veuillez vous connecter pour postuler à cette offre.');
      this.router.navigate(['/auth/login']);
      return;
    }
    this.selectedJob = job;
    this.showApplyModal = true;
  }

  confirmApplication() {
    if (!this.cvUrl) {
      alert('Veuillez renseigner le lien de votre CV.');
      return;
    }

    const application: any = {
      jobOffer: { id: this.selectedJob.id },
      candidate: { id: this.currentUser()?.id || 2 }, // Utilise l'ID du candidat (par défaut 2 si test)
      statut: 'RECU',
      cvPath: this.cvUrl,
      lettreMotivation: this.coverLetter
    };

    this.appService.apply(application).subscribe({
      next: () => {
        alert(`Félicitations ! Votre candidature pour "${this.selectedJob.titre}" a été envoyée.`);
        this.showApplyModal = false;
        this.cvUrl = '';
        this.coverLetter = '';
      },
      error: (err) => {
        console.error('Détail erreur:', err);
        alert('Erreur : ' + (err.error?.message || 'Problème serveur (Vérifiez votre rôle)'));
      }
    });
  }

  onLogout() {
    this.authService.logout();
  }

  private setMockJobs() {
    this.featuredJobs.set([
      { titre: 'Développeur Fullstack Senior', description: 'Expertise Java & Angular requise pour projet innovant.', lieu: 'Paris (75)', salaire: '65000', type: 'CDI' },
      { titre: 'Responsable RH', description: 'Gestion stratégique du recrutement et développement RH.', lieu: 'Lyon (69)', salaire: '48000', type: 'CDI' },
      { titre: 'Product Designer', description: 'Conception d\'interfaces UX/UI haut de gamme sous Figma.', lieu: 'Remote', salaire: '55000', type: 'CDI' }
    ]);
  }
}
