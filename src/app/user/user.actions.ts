import { UserCreate } from "./model/userCreate.model";

export namespace UserActions{
    export class Load{
        static readonly type = '[User] Load';
    }

    export class selectUser{
        static readonly type = '[userDetail] Select'
        constructor(public uuid: string){};
    }

    export class LoadSpecific{
        static readonly type = '[User] Load';
        constructor(public uuid: string){};
    }
    
    
    export class Add{
        static readonly type = '[User] Add';
        constructor(public user: UserCreate) {}
    }
    
    export class Delete{
        static readonly type = '[User] Delete';
        constructor(public uuid: string) {}
    }

    export class Search {
        static readonly type = '[User] Search';
        constructor(public query: string) {}
      }
  }