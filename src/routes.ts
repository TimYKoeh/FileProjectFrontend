import {ActivatedRouteSnapshot, Route, Routes} from '@angular/router';
import { HomeComponent } from './app/home/home.component';
import { UserGroupComponent } from './app/user-group/user-group.component';
import { AlbumComponent } from './app/album/album.component';
import {UserComponent} from './app/user/user.component'
import { inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { UserActions } from './app/user/user.actions';
import { SpecificUserComponent } from './app/person/specificUser.component';
import { associatedUserGroupActions } from './app/person/associatedUserGroups/associatedUserGroups.actions';
import { AlbumService } from './app/album/album.service';

const routeConfig: Routes = [
    {
        path:'',
        component:HomeComponent,
        title:'Home Page'
    },
    {
        path: 'user-group',
        component:UserGroupComponent,
        title:'user-group'
    },
    {
        path:'album',
        component:AlbumComponent,
        resolve: {
          albums: () => inject(AlbumService).getAll(),
        },
        title:'album'
    },
    {
        path: 'user',
        component: UserComponent,
        resolve: {
          userList: () => inject(Store).dispatch(new UserActions.Load()),
        },
        children: [
          {
            path: ':id',
            component: SpecificUserComponent,
            resolve: {
              userDetail: (route: ActivatedRouteSnapshot) => {
                const userId = route.paramMap.get('id')!;
                return inject(Store).dispatch([
                  new UserActions.LoadSpecific(userId),
                  new associatedUserGroupActions.LoadAll(),
                  new associatedUserGroupActions.LoadAssociated(userId)
                ]);
              },
            },
          },
        ],
        title: 'user'
      }
      
];

export default routeConfig;

