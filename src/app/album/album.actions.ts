export namespace AlbumActions{

    export class LoadAll{        
        static readonly type = '[Album] loadAll'
    }

    export class submitApplication{
        static readonly type = '[String] submit'
    }

    export class Delete{
        static readonly type = '[User] Delete';
        constructor(public uuid: string) {}
    }
}