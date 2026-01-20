import { Component, Input, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent } from './user-list/user-list.component';
import { dispatch, select, Store } from '@ngxs/store';
import { UserActions } from './user.actions';
import { UserState } from './user.state';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
  imports: [UserListComponent, CommonModule, RouterOutlet]
})
export class UserComponent {

  userList = select(UserState.userList);
  showDetail = signal(false);


  delete = dispatch(UserActions.Delete);
  create = dispatch(UserActions.Add);


  constructor(
    private store: Store,
    private route: ActivatedRoute,
    private router: Router
  ) {


  }
}
