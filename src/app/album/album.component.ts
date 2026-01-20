import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlbumListComponent } from './album-list';
import { Actions, dispatch, ofActionSuccessful, select, Store } from '@ngxs/store';
import { AlbumActions } from './album.actions';
import { AlbumState } from './album.state';

@Component({
  standalone: true,
  selector: 'album',
  templateUrl: './album.component.html',
  styleUrls: ['./album.component.css'],
  imports: [AlbumListComponent, CommonModule]
})
export class AlbumComponent {


  albums = select(AlbumState.albumList);

  loadAll = dispatch(AlbumActions.LoadAll);
  delete = dispatch(AlbumActions.Delete);

  constructor(private actions : Actions) 
  {
    actions.pipe(ofActionSuccessful(AlbumActions.Delete)).subscribe(() => this.loadAll());
  }


  onCreated(name: string): void {
  }
}
