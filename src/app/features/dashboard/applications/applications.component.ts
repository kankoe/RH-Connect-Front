import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationService, Application } from '../../../core/services/application.service';

@Component({
  selector: 'app-applications-list',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .content-card { background: white; border-radius: 24px; border: 1px solid #e2e8f0; padding: 32px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); }
    .data-table { width: 100%; border-collapse: separate; border-spacing: 0 8px; }
    .data-table th { text-align: left; padding: 12px 24px; color: #64748b; font-size: 13px; font-weight: 800; text-transform: uppercase; }
    .data-table td { padding: 18px 24px; background: white; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; }
    .status-badge { px-3; py-1; rounded-full; font-size: 10px; font-weight: 900; text-transform: uppercase; }
  `],
  template: `
    <div class="animate-fade-in">
      <div class="mb-10">
        <h1 class="text-3xl font-black text-slate-900">Candidatures</h1>
        <p class="text-slate-500 font-medium">Suivez et gérez les postulants en temps réel.</p>
      </div>

      <div class="content-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Candidat</th>
              <th>Offre ID</th>
              <th>Date</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let app of applications()" class="hover:bg-slate-50 transition-colors">
              <td class="font-bold text-slate-900">Utilisateur #{{ app.candidate?.id || '?' }}</td>
              <td class="font-semibold text-slate-600">Poste #{{ app.jobOffer?.id || '?' }}</td>
              <td class="text-slate-500 text-sm">{{ app.dateCandidature | date:'dd/MM/yyyy HH:mm' }}</td>
              <td>
                <span [ngClass]="{
                  'bg-amber-100 text-amber-700': app.statut === 'RECU' || app.statut === 'EN_ATTENTE',
                  'bg-blue-100 text-blue-700': app.statut === 'ENTRETIEN',
                  'bg-emerald-100 text-emerald-700': app.statut === 'ACCEPTE',
                  'bg-red-100 text-red-700': app.statut === 'REFUSE'
                }" class="px-3 py-1 rounded-full text-[10px] font-black">
                  {{ app.statut }}
                </span>
              </td>
              <td>
                <select (change)="updateStatus(app.id!, $any($event.target).value)" class="bg-slate-50 border-none rounded-lg px-3 py-2 text-xs font-bold outline-none cursor-pointer">
                  <option value="">Changer statut</option>
                  <option value="ENTRETIEN">Entretien</option>
                  <option value="ACCEPTE">Accepter</option>
                  <option value="REFUSE">Refuser</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="applications().length === 0" class="text-center py-20">
          <p class="text-slate-400 font-bold">Aucune candidature pour le moment.</p>
        </div>
      </div>
    </div>
  `
})
export class ApplicationsListComponent implements OnInit {
  private appService = inject(ApplicationService);
  applications = signal<Application[]>([]);

  ngOnInit() { this.load(); }

  load() {
    this.appService.getAllApplications().subscribe(data => this.applications.set(data));
  }

  updateStatus(id: number, status: string) {
    if (!status) return;
    this.appService.updateStatus(id, status).subscribe(() => this.load());
  }
}
