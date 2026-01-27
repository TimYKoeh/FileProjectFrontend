import { Injectable } from '@angular/core';
import { Album } from './model/album.model';
import { HttpClient } from '@angular/common/http'
import {Observable} from 'rxjs/internal/Observable'
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlbumService {
    url = 'http://localhost:8080/album';



  constructor(private http: HttpClient) { }


  getAll() : Observable<Album[]>{
    console.log("albums geladen");
    return this.http.get<Album[]>(this.url);
  }

  submitApplication(name: string): Observable<Album> {
    const data = { name };
    return this.http.post<void>(this.url, data).pipe(
      catchError(error => {
        console.error('Fehler beim Senden der Anwendung:', error);
        return of(error);
      }),
      tap(() => console.log('Anwendung erfolgreich gesendet'))
    );
  }

  delete(uuid: string): Observable<void> {
    console.log('Service löscht')
    const url = `${this.url}/${uuid}`;
    return this.http.delete<void>(url);
  }
}
