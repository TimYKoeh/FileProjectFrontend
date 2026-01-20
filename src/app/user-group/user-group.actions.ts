
export namespace UserGroupActions{
    export class Load{
        static readonly type = '[Usergroup] Load';
    }
    
    export class Add{
        static readonly type = '[Usergroup] Add';
        constructor(public name: string) {}
    }
    
    export class Delete{
        static readonly type = '[Usergroup] Delete';
        constructor(public uuid: string) {}
    }
  }