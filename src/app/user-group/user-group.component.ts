import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserGroupListComponent } from './user-group-list/user-group-list.component';
import { Select, Store } from '@ngxs/store';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserGroup } from './model/user-group';
import { UserGroupState } from './user-group.state';
import { UserGroupActions } from './user-group.actions';

@Component({
  standalone: true,
  selector: 'user-group',
  templateUrl: './user-group.component.html',
  styleUrls: ['./user-group.component.css'],
  imports: [UserGroupListComponent, CommonModule]
})
export class UserGroupComponent {
  @Select(UserGroupState.userGroups)
  userGroupList$!: Observable<UserGroup[]>;
  
  constructor(private store: Store) {
    console.log('UserGroupComponent initialized');
    this.store.dispatch(new UserGroupActions.Load());
  }

  ngOnInit(): void {}

  onDelete(uuid: string): void {
    console.log('Deleting user group dispatched: ', uuid);
    this.store.dispatch(new UserGroupActions.Delete(uuid));
  }

  onCreated(name: string): void {
    console.log('Creating user group dispatched:', name);
    this.store.dispatch(new UserGroupActions.Add(name));
  }
}
