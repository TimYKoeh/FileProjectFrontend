import { Component, OnInit, Input, SimpleChanges, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { UserState } from 'src/app/user/user.state';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { associatedUserGroups } from './associatedUserGroups/associatedUserGroups.component';
import { CustomStepper } from './costumeStepper/costumeStepper';
import { userDetailComponent } from './userDetail/userDetail.component';
import { userDetail } from './model/userDetail.model';
import { associatedUserGroupsState } from './associatedUserGroups/associatedUserGroups.state';
import { UserGroup } from '../user-group/model/user-group';
import { associatedUserGroupActions } from './associatedUserGroups/associatedUserGroups.actions';

@Component({
  selector: 'specific-user',
  standalone: true,
  templateUrl: './specificUser.component.html',
  styleUrls: ['./specificUser.component.css'],
  imports: [CommonModule, CdkStepperModule, CustomStepper, userDetailComponent, associatedUserGroups]
})

export class SpecificUserComponent{
  
  @Select(UserState.selectedUser)
  selectedUser$!: Observable<userDetail>;

  @Select(associatedUserGroupsState.allGroups) 
  allGroups$!: Observable<UserGroup[]>;

  @Select(associatedUserGroupsState.associatedGroups)
  associatedGroups$!: Observable<UserGroup[]>;
  

  constructor(private store: Store) {}


  onGroupToggle(event: { group: UserGroup, isChecked: boolean }): void {
    const { group, isChecked } = event;
    this.store.dispatch(new associatedUserGroupActions.ToggleAssociation(group.uuid, group, isChecked));
  }

  saveChanges(): void {
    const user = this.store.selectSnapshot(UserState.selectedUser);
    const userId= user?.uuid;
    
      if (userId) {
        const associatedGroups = this.store.selectSnapshot(associatedUserGroupsState.associatedGroups);       
          this.store.dispatch(new associatedUserGroupActions.SaveChanges(userId, associatedGroups));
      }
  }
  
}
