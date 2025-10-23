import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EcueService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  /**
   * Récupère les ECUEs pour l'enseignant responsable connecté
   */
  getEcuesByResponsable(): Observable<any[]> {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('Aucun token trouvé dans le localStorage');
      return of([]); // Retourne un tableau vide si pas de token
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json'
    });

    return this.http.get<any[]>(`${this.apiUrl}/enseignant-responsable/ecues`, { headers });
  }

  /**
   * Récupère les détails d’un ECUE par son ID
   */
  getEcueDetails(id: number): Observable<any> {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('Aucun token trouvé dans le localStorage');
      return of(null); // Retourne null si pas de token
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json'
    });

    return this.http.get<any>(`${this.apiUrl}/ecue/${id}/details`, { headers });
  }

  updateEcueDetails(id: number, ecueData: any): Observable<any> {
  const token = localStorage.getItem('token');
  if (!token) {
    console.error('Aucun token trouvé dans le localStorage');
    return of(null);
  }

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  });

  return this.http.put<any>(`${this.apiUrl}/ecue/${id}/update`, ecueData, { headers });
}

ajouterCommentaire(id: number, data: { contenu: string }): Observable<any> {
  const token = localStorage.getItem('token');
  if (!token) return of(null);

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  });

  return this.http.post<any>(`${this.apiUrl}/ecue/${id}/commentaires`, data, { headers });
}

/**recuperer les ecues de validateur connecté */
  getEcuesByValidateur(): Observable<any[]> {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('Aucun token trouvé dans le localStorage');
      return of([]); // Retourne un tableau vide si pas de token
    }

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json'
    });

    return this.http.get<any[]>(`${this.apiUrl}/enseignant-validateur/ecues`, { headers });
  }
validerEcue(id: number): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/json'
  });

  return this.http.put<any>(`${this.apiUrl}/ecue/${id}/valider`, {}, { headers });
}

}
