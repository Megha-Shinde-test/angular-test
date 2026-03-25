import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Bookmark } from '../../bookmarks/data-access/bookmarks.models';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookmarksApi {
  private readonly baseUrl = 'http://localhost:3000/bookmarks';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Bookmark[]> {
    return this.http.get<Bookmark[]>(this.baseUrl);
  }

  getById(id: number): Observable<Bookmark> {
    return this.http.get<Bookmark>(`${this.baseUrl}/${id}`);
  }

  create(payload: Omit<Bookmark, 'id'>): Observable<Bookmark> {
    return this.http.post<Bookmark>(this.baseUrl, payload);
  }

  update(id: number, changes: Partial<Bookmark>): Observable<Bookmark> {
    return this.http.patch<Bookmark>(`${this.baseUrl}/${id}`, changes);
  }
}