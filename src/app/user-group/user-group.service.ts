import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import {catchError, of, tap } from 'rxjs';
import { UserGroup } from './model/user-group';



@Injectable({
  providedIn: 'root'
})
export class UserGroupService {
  url = 'http://localhost:8080/user_groups';

  constructor(private http: HttpClient) {}

  getAll(): Observable<UserGroup[]> {
    console.log('GET all user groups called');
    return this.http.get<UserGroup[]>(this.url).pipe(
      tap(response => {
        console.log('API Response:', response);
      }),
      catchError(error => {
        console.error('Error in HTTP GET:', error);
        return of([]);
      })
    );
  }

  submitApplication(name: string): Observable<UserGroup> {
    const data = { name };
    return this.http.post<UserGroup>(this.url, data).pipe(
      catchError(error => {
        console.error('Error when submitting application:', error);
        return of(error);
      }),
      tap(() => console.log('Application sent'))
    );
  }

  delete(uuid: string): Observable<UserGroup> {
    const url = `${this.url}/${uuid}`;
    return this.http.delete<UserGroup>(url).pipe(
      tap(() => console.log(`User group with UUID ${uuid} deleted successfully`)),
      catchError(error => {
        console.error('Error in HTTP DELETE:', error);
        return of(error);
      })
    );
  }
}
