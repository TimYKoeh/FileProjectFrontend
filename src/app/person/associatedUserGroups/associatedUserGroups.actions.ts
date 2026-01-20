import { UserGroup } from "src/app/user-group/model/user-group";
import { User } from "src/app/user/model/user.model";

export namespace associatedUserGroupActions{
    export class LoadAll{
        static readonly type = '[UserGroup] LoadAll'
    }

    export class LoadAssociated{
        static  readonly type = '[UserGroup] LoadAssociated';
        constructor(public uuid: string){}
    }

    export class ToggleAssociation {
        static readonly type = '[UserGroup] Toggle Association';
        constructor(public uuid: string, public group: UserGroup, public isChecked: boolean) {}
    }

    export class SaveChanges {
        static readonly type = '[UserGroup] SaveChanges';
        constructor(public userId: string, public associatedGroups: UserGroup[]) {}
      }
}
