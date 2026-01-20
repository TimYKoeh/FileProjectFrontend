  /*
import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http'
import {Observable} from 'rxjs/internal/Observable'
import {userDetail} from './model/userDetail.model';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
    url = 'http://localhost:8080/user';


  constructor(private http: HttpClient) { }


  get(uuid: string): Observable<userDetail>{
    console.log("show userDetail with uuid" + uuid);
    const url = `${this.url}/${uuid}`;
    return this.http.get<userDetail>(url);
  }

  update(userDetail: userDetail): Observable<any> {
    console.log("updating user with Uuid:" + userDetail.uuid);
    const url = `${this.url}/${userDetail.uuid}`
    return this.http.put(url, userDetail);
  }
    
}
  */