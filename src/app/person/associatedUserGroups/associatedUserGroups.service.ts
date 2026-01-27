import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';
import { UserGroup } from 'src/app/user-group/model/user-group';

@Injectable({
  providedIn: 'root'
})
export class associatedUserGroupsService {
    url = 'http://localhost:8080/user_groups';



  constructor(private http: HttpClient) { }


  getGroupsAssociatedToUser(uuid:string): Observable<UserGroup[]>{ 
    console.log("get List of userGroups associated with: " + uuid);
    //const url = `${this.url}/user?uuid=${uuid}`
    const url = `http://localhost:8080/user/${uuid}/usergroups`
    return this.http.get<UserGroup[]>(url);
  }

  getAll(): Observable<UserGroup[]>{
    console.log("getting all userGroups");
    const url = this.url;
    return this.http.get<UserGroup[]>(url);
  }

  updateUserGroup(userId: string, associatedGroupIds: string[]): Observable<any> {
    const url = `http://localhost:8080/user/${userId}/usergroups`;
    return this.http.put(url, associatedGroupIds);
  }

}