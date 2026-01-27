import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import {Observable} from 'rxjs/internal/Observable'
import { catchError, of, tap, throwError } from 'rxjs';
import { User } from './model/user.model';
import { userDetail } from '../person/model/userDetail.model';
import { UserCreate } from './model/userCreate.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
    url = 'http://localhost:8080/user';



  constructor(private http: HttpClient) { }


  getAll() : Observable<User[]>{
    console.log("user geladen");
    return this.http.get<User[]>(this.url);
  }

  search(query: string) : Observable<User[]>{
    const url = `${this.url}Con?name=${query}`;
    console.log("search for user: " + url);
    return this.http.get<User[]>(url);
  }

  get(uuid: string) : Observable<userDetail>{
    console.log("detail geladen");
    const url = `${this.url}/${uuid}`;
    return this.http.get<userDetail>(url);
  }

  getByName(name: string): Observable<User>{
    console.log("user geladen: " + name);
    const url = `${this.url}?name=${name}`
    return this.http.get<User>(url);
  }

  submitApplication(newUser: UserCreate): Observable<void> {
    return this.http.post<void>(this.url, newUser).pipe(
      catchError(error => {
        console.error('Fehler beim Senden der Anwendung:', error);
        return of(); 
      }),
      tap(() => console.log('Anwendung erfolgreich gesendet: ', newUser))
    );
  }

  delete(uuid: string): Observable<void> {
    console.log('Service löscht')
    const url = `${this.url}/${uuid}`;
    return this.http.delete<void>(url);
  }
}
