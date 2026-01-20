import { State, Action, StateContext, Selector } from '@ngxs/store';
import { Injectable } from '@angular/core';
import { switchMap, tap } from 'rxjs/operators';
import { append, patch, removeItem } from '@ngxs/store/operators';
import { User } from './model/user.model';
import { UserService } from './user.service';
import { UserActions } from './user.actions';
import { userDetail } from '../person/model/userDetail.model';

export interface UserStateModel {
  userList: User[];
  searchQuery: string;
  selectedUser?: userDetail; 
}


@State<UserStateModel>({
  name: 'user',
  defaults: {
    searchQuery: '',
    userList: [],
    selectedUser: undefined
  }
})

@Injectable()
export class UserState {
  
  constructor(private userService: UserService) {}


  @Selector()
  static userList(state: UserStateModel): User[] {
    return state.userList;
  }

  @Selector()
  static selectedUser(state: UserStateModel): userDetail | undefined {
      return state.selectedUser;
  }


  @Selector()
  static getUserById(state: UserStateModel): (uuid: string) => User | undefined {
    return (uuid: string) => state.userList.find(user => user.uuid === uuid);
  }


  @Action(UserActions.Load)
  loadUser(ctx: StateContext<UserStateModel>) {
    console.log('Fetching users...');
    return this.userService.getAll().pipe(
      tap((userList: User[]) => {
        ctx.patchState({ userList });
        console.log('✅ Users loaded:', userList);
      })
    );
  }

  @Action(UserActions.selectUser)
  selectUser(ctx: StateContext<UserStateModel>, action: UserActions.selectUser) {
      console.log('Selecting user with UUID:', action.uuid);
  
      return this.userService.get(action.uuid).pipe(
          tap((userDetail: userDetail) => {
              ctx.patchState({ selectedUser: userDetail });
              console.log('✅ User selected:', userDetail);
          })
      );
  }
  

  @Action(UserActions.LoadSpecific)
  loadSpecificUser(ctx: StateContext<UserStateModel>, action: UserActions.LoadSpecific) {
      console.log('Loading user with uuid:', action.uuid);
      return this.userService.get(action.uuid).pipe(
          tap((userDetail: userDetail) => {
              console.log('✅ UserDetail received:', userDetail);
              ctx.patchState({ selectedUser: userDetail });
          })
      );
  }
  
  
  

  @Action(UserActions.Delete)
  deleteUser(ctx: StateContext<UserStateModel>, action: UserActions.Delete) {
    console.log('Deleting user:', action.uuid);
    return this.userService.delete(action.uuid).pipe(
      tap(() => {
        ctx.setState(
          patch<UserStateModel>({
            userList: removeItem<User>(user => user.uuid === action.uuid)
          })
        );
        console.log('✅ User deleted from state:', action.uuid);
      })
    );
  }

  @Action(UserActions.Add)
  addUser(ctx: StateContext<UserStateModel>, action: UserActions.Add) {
    console.log('Adding user:', action.user);
    return this.userService.submitApplication(action.user).pipe(
      switchMap(() => this.userService.getByName(action.user.name)),
      tap((user) => {
        ctx.setState(
          patch<UserStateModel>({
            userList: append<User>([user])
          })
        );
        console.log('✅ User added and state updated.');
        ctx.dispatch(new UserActions.Load());
      })
    );
  }

  @Action(UserActions.Search)
  search(ctx: StateContext<UserStateModel>, action: UserActions.Search) {
    ctx.patchState({ searchQuery: action.query });
  }
}
