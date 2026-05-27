import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InterviewService, Interview } from '../../../core/services/interview.service';
import { ApplicationService, Application } from '../../../core/services/application.service';

@Component({
  selector: 'app-interviews-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    .content-card { background: white; border-radius: 24px; border: 1px solid #e2e8f0; padding: 32px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .data-table { width: 100%; border-collapse: separate; border-spacing: 0 8px; }
    .data-table th { text-align: left; padding: 12px 24px; color: #64748b; font-size: 13px; font-weight: 800; text-transform: uppercase; }
    .data-table td { padding: 18px 24px; background: white; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; }
    .input-field { width: 100%; padding: 12px 16px; border-radius: 12px; border: 1px solid #e2e8f0; outline: none; transition: border-color 0.2s; font-weight: 500; margin-bottom: 16px; }
    .input-field:focus { border-color: #4f46e5; }
  `],
  template: `
    <div class="animate-fade-in">
      <div class="flex justify-between items-center mb-10">
        <div>
          <h1 class="text-3xl font-black text-slate-900">Entretiens</h1>
          <p class="text-slate-500 font-medium mt-1">Planifiez et suivez les rendez-vous avec vos candidats.</p>
        </div>
        <button (click)="showForm = !showForm" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:bg-indigo-700 transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          {{ showForm ? 'Fermer' : 'Planifier un entretien' }}
        </button>
      </div>

      <!-- FORMULAIRE DE PLANIFICATION -->
      <div *ngIf="showForm" class="content-card mb-10 border-indigo-100 bg-indigo-50/10">
        <h3 class="text-lg font-bold text-slate-900 mb-6">Nouvel Entretien</h3>
        <form (ngSubmit)="schedule()" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-bold text-slate-700 mb-2 block">Candidature (ID)</label>
            <input type="number" [(ngModel)]="newInterview.applicationId" name="appId" class="input-field" placeholder="ID de la candidature">
          </div>
          <div>
            <label class="text-sm font-bold text-slate-700 mb-2 block">Date & Heure</label>
            <input type="datetime-local" [(ngModel)]="newInterview.dateEntretien" name="date" class="input-field">
          </div>
          <div>
            <label class="text-sm font-bold text-slate-700 mb-2 block">Type d'entretien</label>
            <select [(ngModel)]="newInterview.type" name="type" class="input-field">
              <option value="TECHNIQUE">Technique</option>
              <option value="RH">RH</option>
              <option value="FINAL">Final avec Direction</option>
            </select>
          </div>
          <div>
            <label class="text-sm font-bold text-slate-700 mb-2 block">Notes / Lieu</label>
            <input type="text" [(ngModel)]="newInterview.notes" name="notes" class="input-field" placeholder="Lien Meet ou Bureau">
          </div>
          <div class="col-span-full flex justify-end gap-4">
            <button type="button" (click)="showForm = false" class="font-bold text-slate-500">Annuler</button>
            <button type="submit" class="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold">Enregistrer</button>
          </div>
        </form>
      </div>

      <!-- LISTE DES ENTRETIENS -->
      <div class="content-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Candidature</th>
              <th>Date & Heure</th>
              <th>Type</th>
              <th>Notes</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let interview of interviews()" class="hover:bg-slate-50 transition-colors">
              <td class="font-bold text-slate-900">App #{{ interview.applicationId }}</td>
              <td class="font-semibold text-slate-600">{{ interview.dateEntretien | date:'dd/MM/yyyy HH:mm' }}</td>
              <td><span class="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">{{ interview.type }}</span></td>
              <td class="text-sm text-slate-500">{{ interview.notes || '-' }}</td>
              <td>
                <span class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black">
                  {{ interview.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <div *ngIf="interviews().length === 0" class="text-center py-20">
          <p class="text-slate-400 font-bold">Aucun entretien planifié.</p>
        </div>
      </div>
    </div>
  `
})
export class InterviewsListComponent implements OnInit {
  private interviewService = inject(InterviewService);
  interviews = signal<Interview[]>([]);
  showForm = false;
  newInterview: Partial<Interview> = { type: 'TECHNIQUE', status: 'PLANIFIE' };

  ngOnInit() { this.load(); }

  load() {
    this.interviewService.getInterviews().subscribe(data => this.interviews.set(data));
  }

  schedule() {
    if (this.newInterview.applicationId && this.newInterview.dateEntretien) {
      this.interviewService.scheduleInterview(this.newInterview as Interview).subscribe(() => {
        this.load();
        this.showForm = false;
        this.newInterview = { type: 'TECHNIQUE', status: 'PLANIFIE' };
      });
    }
  }
}
