import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="animate-fade-in">
      <div class="mb-10">
        <h1 class="text-3xl font-black text-slate-900 tracking-tight">{{ title }}</h1>
        <p class="text-slate-500 font-medium mt-1">Ce module est en cours de déploiement pour RHConnect.</p>
      </div>
      <div class="bg-white rounded-[32px] p-20 border border-dashed border-slate-200 text-center">
        <div class="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl">
          ⚙️
        </div>
        <h3 class="text-xl font-bold text-slate-800 mb-2">Espace en préparation</h3>
        <p class="text-slate-500 max-w-sm mx-auto">Nous finalisons l'intégration de ce module avec vos services backend pour une expérience optimale.</p>
      </div>
    </div>
  `
})
export class PlaceholderComponent {
  title = 'Module RH';
}

@Component({ selector: 'app-applications', standalone: true, imports: [CommonModule, PlaceholderComponent], template: '<app-placeholder></app-placeholder>' })
export class ApplicationsComponent extends PlaceholderComponent { override title = 'Candidatures'; }

@Component({ selector: 'app-interviews', standalone: true, imports: [CommonModule, PlaceholderComponent], template: '<app-placeholder></app-placeholder>' })
export class InterviewsComponent extends PlaceholderComponent { override title = 'Entretiens'; }

@Component({ selector: 'app-onboarding', standalone: true, imports: [CommonModule, PlaceholderComponent], template: '<app-placeholder></app-placeholder>' })
export class OnboardingComponent extends PlaceholderComponent { override title = 'Onboarding'; }

@Component({ selector: 'app-ai', standalone: true, imports: [CommonModule, PlaceholderComponent], template: '<app-placeholder></app-placeholder>' })
export class AIComponent extends PlaceholderComponent { override title = 'Module IA'; }
