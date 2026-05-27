import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: 'register',
        loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
      }
    ]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    children: [
      {
        path: 'jobs',
        loadComponent: () => import('./features/dashboard/jobs-management/jobs-management.component').then(m => m.JobsManagementComponent)
      },
      {
        path: 'applications',
        loadComponent: () => import('./features/dashboard/applications/applications.component').then(m => m.ApplicationsListComponent)
      },
      {
        path: 'interviews',
        loadComponent: () => import('./features/dashboard/interviews/interviews.component').then(m => m.InterviewsListComponent)
      },
      {
        path: 'onboarding',
        loadComponent: () => import('./features/dashboard/dashboard-modules').then(m => m.OnboardingComponent)
      },
      {
        path: 'ai',
        loadComponent: () => import('./features/dashboard/dashboard-modules').then(m => m.AIComponent)
      }
    ]
  }
];
