import { State, Action, StateContext, Selector } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { UserGroupService } from './user-group.service';
import {UserGroupActions } from './user-group.actions';
import { UserGroup } from './model/user-group';
import { tap } from 'rxjs/operators';
import { append, patch, removeItem } from '@ngxs/store/operators';


export interface UserGroupStateModel {
  userGroups: UserGroup[];
}

@State<UserGroupStateModel>({
  name: 'userGroups',
  defaults: {
    userGroups: []
  }
})
@Injectable()
export class UserGroupState {
  constructor(private userGroupService: UserGroupService) {}

  @Selector()
  static userGroups(state: UserGroupStateModel) {
    return state.userGroups;
  }

  @Action(UserGroupActions.Load)
  loadUserGroups(ctx: StateContext<UserGroupStateModel>) {
    console.log('LoadUserGroups action received in state');
  
    return this.userGroupService.getAll().pipe(
      tap((userGroups: UserGroup[]) => {
        console.log('Received LoadUsergroups:', userGroups);
        ctx.patchState({ userGroups });
        console.log('State updated with user groups');
      })
    );
  }
  

  @Action(UserGroupActions.Delete)
  deleteUserGroup(ctx: StateContext<UserGroupStateModel>, action: UserGroupActions.Delete) {
    console.log('Deleting user group:', action.uuid);

    return this.userGroupService.delete(action.uuid).pipe(
      tap(() => {ctx.setState(
        patch<UserGroupStateModel>({
          userGroups: removeItem<UserGroup>(ug => ug.uuid === action.uuid)
        }));
        console.log('User group deleted in state');
      })
    );
  }

  @Action(UserGroupActions.Add)
  addUserGroup(ctx: StateContext<UserGroupStateModel>, action: UserGroupActions.Add) {
    console.log('Adding user group:', action.name);

    return this.userGroupService.submitApplication(action.name).pipe(
      tap((ug) => {
        ctx.setState(
          patch<UserGroupStateModel>({
            userGroups: append<UserGroup>([ug])
          }));
        console.log('User group added in state, reloading list...');
        //ctx.dispatch(new UserGroupActions.Load());
      })
    );
  }
}
