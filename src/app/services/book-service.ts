import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private readonly baseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) {}

  /**
   * 📚 Récupérer tous les livres d’informatique
   */
  getBooks(limit: number = 20): Observable<any> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<any>(`${this.baseUrl}/subjects/computers.json`, { params });
  }

  /**
   * 🔎 Récupérer un livre par son identifiant (works/OLxxxW)
   */
  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/works/${id}.json`);
  }

  /**
   * 🔍 Recherche par titre
   */
  searchBooksByTitle(title: string, limit: number = 20): Observable<any> {
    const params = new HttpParams()
      .set('title', title)
      .set('limit', limit.toString());
    return this.http.get<any>(`${this.baseUrl}/search.json`, { params });
  }

  /**
   * 📅 Recherche par année de première édition
   */
  searchBooksByYear(year: number, limit: number = 20): Observable<any> {
    const params = new HttpParams()
      .set('first_publish_year', year.toString())
      .set('limit', limit.toString());
    return this.http.get<any>(`${this.baseUrl}/search.json`, { params });
  }

  /**
   * 🎯 Recherche combinée (titre + année)
   */
  searchBooks(title?: string, year?: number, limit: number = 20): Observable<any> {
    let params = new HttpParams().set('limit', limit.toString());
    if (title) params = params.set('title', title);
    if (year) params = params.set('first_publish_year', year.toString());

    return this.http.get<any>(`${this.baseUrl}/search.json`, { params });
  }
}
