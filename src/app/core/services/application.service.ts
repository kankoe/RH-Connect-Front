import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Application {
  id?: number;
  jobOffer: { id: number };
  candidate: { id: number };
  statut?: string;
  dateCandidature?: string;
  cvPath?: string;
  lettreMotivation?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/applications';

  getAllApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(this.apiUrl);
  }

  getApplicationsByJob(jobId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/offer/${jobId}`);
  }

  apply(application: Application): Observable<Application> {
    return this.http.post<Application>(`${this.apiUrl}/apply`, application);
  }

  updateStatus(id: number, status: string): Observable<Application> {
    return this.http.put<Application>(`${this.apiUrl}/${id}/status?status=${status}`, {});
  }
}
