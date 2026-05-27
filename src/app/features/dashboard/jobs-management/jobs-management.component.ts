import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JobService } from '../../../core/services/job.service';
import { JobOffer, JobStatus } from '../../../models/job-offer.model';

@Component({
  selector: 'app-jobs-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    .content-card { background: white; border-radius: 24px; border: 1px solid #e2e8f0; padding: 32px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .data-table { width: 100%; border-collapse: separate; border-spacing: 0 8px; }
    .data-table th { text-align: left; padding: 12px 24px; color: #64748b; font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
    .data-table td { padding: 20px 24px; background: white; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; }
    .data-table tr td:first-child { border-left: 1px solid #f1f5f9; border-top-left-radius: 16px; border-bottom-left-radius: 16px; }
    .data-table tr td:last-child { border-right: 1px solid #f1f5f9; border-top-right-radius: 16px; border-bottom-right-radius: 16px; }
    .btn-action { width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; border: none; cursor: pointer; }
    .input-field { width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid #e2e8f0; outline: none; transition: border-color 0.2s; font-weight: 500; }
    .input-field:focus { border-color: #4f46e5; }
  `],
  template: `
    <div class="animate-fade-in">
      <div class="flex justify-between items-center mb-10">
        <div>
          <h1 class="text-3xl font-black text-slate-900 tracking-tight">Gestion des Offres</h1>
          <p class="text-slate-500 font-medium mt-1">Créez et gérez vos opportunités de carrière.</p>
        </div>
        <button (click)="showForm = !showForm" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          {{ showForm ? 'Fermer' : 'Nouvelle offre' }}
        </button>
      </div>

      <!-- FORMULAIRE DE CRÉATION -->
      <div *ngIf="showForm" class="content-card mb-10 border-indigo-100 bg-indigo-50/10">
        <h3 class="text-lg font-bold text-slate-900 mb-6">Détails de l'offre</h3>
        <form (ngSubmit)="saveOffer()" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-sm font-bold text-slate-700 ml-1">Titre du poste</label>
            <input type="text" [(ngModel)]="newOffer.titre" name="titre" class="input-field" placeholder="ex: Développeur Senior">
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold text-slate-700 ml-1">Localisation</label>
            <input type="text" [(ngModel)]="newOffer.lieu" name="lieu" class="input-field" placeholder="ex: Paris / Remote">
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold text-slate-700 ml-1">Salaire annuel (€)</label>
            <input type="number" [(ngModel)]="newOffer.salaire" name="salaire" class="input-field" placeholder="ex: 55000">
          </div>
          <div class="space-y-2">
            <label class="text-sm font-bold text-slate-700 ml-1">Statut</label>
            <select [(ngModel)]="newOffer.statut" name="statut" class="input-field appearance-none bg-white">
              <option value="OUVERTE">Ouverte</option>
              <option value="FERMEE">Fermée</option>
            </select>
          </div>
          <div class="col-span-full space-y-2">
            <label class="text-sm font-bold text-slate-700 ml-1">Description du poste</label>
            <textarea [(ngModel)]="newOffer.description" name="description" rows="4" class="input-field" placeholder="Décrivez les missions et le profil recherché..."></textarea>
          </div>
          <div class="col-span-full flex justify-end gap-4 mt-2">
            <button type="button" (click)="showForm = false" class="px-6 py-3 font-bold text-slate-600">Annuler</button>
            <button type="submit" class="bg-indigo-600 text-white px-10 py-3 rounded-xl font-bold shadow-md hover:bg-indigo-700">Publier l'offre</button>
          </div>
        </form>
      </div>

      <!-- LISTE DES OFFRES -->
      <div class="content-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Poste</th>
              <th>Localisation</th>
              <th>Salaire</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let job of jobs()" class="hover:bg-slate-50 transition-colors">
              <td>
                <p class="font-bold text-slate-900">{{ job.titre }}</p>
                <p class="text-xs text-slate-400 mt-1">Publiée le {{ job.dateCreation | date:'dd/MM/yyyy' }}</p>
              </td>
              <td class="font-semibold text-slate-600">{{ job.lieu }}</td>
              <td class="font-bold text-slate-900">{{ job.salaire | number }}€</td>
              <td>
                <span [ngClass]="job.statut === 'OUVERTE' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'" 
                      class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                  {{ job.statut }}
                </span>
              </td>
              <td>
                <div class="flex gap-2">
                  <button (click)="deleteJob(job.id!)" class="btn-action bg-red-50 text-red-500 hover:bg-red-500 hover:text-white">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="jobs().length === 0" class="text-center py-20">
           <p class="text-slate-400 font-bold">Aucune offre à gérer pour le moment.</p>
        </div>
      </div>
    </div>
  `
})
export class JobsManagementComponent implements OnInit {
  private jobService = inject(JobService);
  
  jobs = signal<JobOffer[]>([]);
  showForm = false;
  newOffer: Partial<JobOffer> = {
    statut: JobStatus.OUVERTE
  };

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.jobService.getAllOffers().subscribe(data => this.jobs.set(data));
  }

  saveOffer() {
    if (this.newOffer.titre && this.newOffer.description) {
      this.jobService.createOffer(this.newOffer as JobOffer).subscribe(() => {
        this.loadJobs();
        this.showForm = false;
        this.newOffer = { statut: JobStatus.OUVERTE };
      });
    }
  }

  deleteJob(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cette offre ?')) {
      this.jobService.deleteOffer(id).subscribe(() => this.loadJobs());
    }
  }
}
