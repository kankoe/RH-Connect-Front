import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AIService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/ai';

  getRecommendations(candidateId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/recommendations/${candidateId}`);
  }

  analyzeProfile(profileData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/analyze`, profileData);
  }
}
