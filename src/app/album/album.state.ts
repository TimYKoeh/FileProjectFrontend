import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { Album } from './model/album.model';
import { AlbumActions } from './album.actions';
import { AlbumService } from './album.service';
import { tap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

export interface AlbumStateModel {
  albumList: Album[];
}

@State<AlbumStateModel>({
  name: 'album',
  defaults: {
    albumList: []
  }
})
@Injectable()
export class AlbumState {

  constructor(private albumService: AlbumService) {}

  @Selector()
  static albumList(state: AlbumStateModel): Album[] {
    return state.albumList;
  }


  @Action(AlbumActions.LoadAll)
  loadAll(ctx: StateContext<AlbumStateModel>) {
    return this.albumService.getAll().pipe(
      tap((albums) => {
        ctx.patchState({ albumList: albums });
      }),
      catchError(err => {
        console.error("Fehler beim Laden der Alben:", err);
        return of(err);
      })
    );
  }



  @Action(AlbumActions.Delete)
  deleteAlbum(ctx: StateContext<AlbumStateModel>, action: AlbumActions.Delete) {
    return this.albumService.delete(action.uuid).pipe(
      tap(() => {
        ctx.dispatch(new AlbumActions.LoadAll());
      }),
      catchError(err => {
        console.error("Fehler beim Löschen:", err);
        return of(err);
      })
    );
  }

  

  @Action(AlbumActions.submitApplication)
  submit(ctx: StateContext<AlbumStateModel>, action: AlbumActions.submitApplication) {
    console.log("submitApplication action received");
    return this.albumService.submitApplication((action as any).name).pipe(
      tap(() => {
        ctx.dispatch(new AlbumActions.LoadAll());
      }),
      catchError(err => {
        console.error("Fehler beim Erstellen des Albums:", err);
        return of(err);
      })
    );
  }
}
