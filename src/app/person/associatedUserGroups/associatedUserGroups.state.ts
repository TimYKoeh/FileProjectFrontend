import { Injectable } from "@angular/core";
import { Action, Selector, State, StateContext } from "@ngxs/store";
import { UserGroup } from "src/app/user-group/model/user-group";
import { associatedUserGroupsService } from "./associatedUserGroups.service";
import { associatedUserGroups } from "./associatedUserGroups.component";
import { associatedUserGroupActions } from "./associatedUserGroups.actions";
import { UserGroupState } from "src/app/user-group/user-group.state";
import { UserGroupActions } from "src/app/user-group/user-group.actions";
import { tap } from "rxjs";

export interface associatedUserGroupsStateModel{
    allGroups: UserGroup[];
    associatedGroups:UserGroup[];
}

@State<associatedUserGroupsStateModel>({
    name: 'associatedUserGroups',
    defaults: {
      allGroups: [],
      associatedGroups: []
    }
  })

  @Injectable()
  export class associatedUserGroupsState{
    constructor(private associatedUserGroupsService: associatedUserGroupsService){}

    @Selector()
    static allGroups(state: associatedUserGroupsStateModel){
        return state.allGroups
    }

    @Selector()
    static associatedGroups(state: associatedUserGroupsStateModel){
        return state.associatedGroups;
    }

    @Action(associatedUserGroupActions.LoadAll)
    loadAllGroups(ctx: StateContext<associatedUserGroupsStateModel>) {
      console.log("Loading all UserGroups in State...");
      return this.associatedUserGroupsService.getAll().pipe(
        tap((allGroups: UserGroup[]) => {
          console.log("Received UserGroups", allGroups);
          ctx.patchState({ allGroups: allGroups || [] }); // Absicherung gegen null/undefined
          console.log("State updated with all userGroups");
        })
      );
    }
    


    @Action(associatedUserGroupActions.LoadAssociated)
    loadAssociatedGroups(ctx: StateContext<associatedUserGroupsStateModel>, action: associatedUserGroupActions.LoadAssociated){
        console.log("loading specific UserGroups in State...");
        
        return this.associatedUserGroupsService.getGroupsAssociatedToUser(action.uuid).pipe(
            tap((associatedGroups: UserGroup[]) => {
                console.log("Received UserGroups", associatedGroups);
                ctx.patchState({associatedGroups});
                console.log("State updated with associated userGroups");
            })
        );
    }

    @Action(associatedUserGroupActions.ToggleAssociation)
    toggleAssociation(ctx: StateContext<associatedUserGroupsStateModel>, action: associatedUserGroupActions.ToggleAssociation) {
      const state = ctx.getState();
      const updated = action.isChecked
        ? [...state.associatedGroups, action.group]
        : state.associatedGroups.filter(g => g.uuid !== action.group.uuid);
      ctx.patchState({ associatedGroups: updated });
    }

    @Action(associatedUserGroupActions.SaveChanges)
    saveChanges(ctx: StateContext<associatedUserGroupsStateModel>, action: associatedUserGroupActions.SaveChanges) {
      const { userId, associatedGroups } = action;
      
      const associatedGroupIds = associatedGroups.map(group => group.uuid);
      
      console.log('Saving changes for user', userId, associatedGroupIds);
    
      return this.associatedUserGroupsService.updateUserGroup(userId, associatedGroupIds).pipe(
        tap(() => {
          console.log('User groups saved successfully.');
        })
      );
    }
    

  }