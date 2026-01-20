import { Component, EventEmitter, Input, Output, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Album } from '../model/album.model';
import {MatTableDataSource, MatTableModule} from '@angular/material/table'
import { MatIconModule } from '@angular/material/icon';
import {MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AlbumCreateComponent } from '../album-create/album-create.component';
import { MatSort, MatSortModule  } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';


@Component({
    selector: 'album-list',
    standalone: true,
    templateUrl: `./album-list.component.html`,
    styleUrls: ['./album-list.component.css'],
    imports: [MatButtonModule, MatSortModule, AlbumCreateComponent, MatDialogModule, MatIconModule, CommonModule, MatTableModule]
})
export class AlbumListComponent {

  @Input()
  set list(data: Album[] | null) {
    this.dataSource.data = data || [];
  }
  @Output()
  onCreate = new EventEmitter<string>();
  @Output()
  onDelete = new EventEmitter<string>();

  dataSource: MatTableDataSource<Album> = new MatTableDataSource<Album>();
  displayedColumns = ['name', 'uuid', 'delete'];

  @ViewChild(MatSort) sort!: MatSort;

  constructor(public dialog: MatDialog) { }

  ngAfterViewInit() {
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }
  

  openAlbumCreateDialog(): void {
    const dialogRef = this.dialog.open(AlbumCreateComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      
      });

    dialogRef.componentInstance.albumCreated.subscribe((name: string) => {
      this.submitApplication(name);
    });
  }

  submitApplication(name: string): void {
    this.onCreate.emit(name);
  }

  search(event: any): void{
    const searchTerm = event.target.value.trim().toLowerCase();
    this.dataSource.filter = searchTerm;
  
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      return data.name.toLowerCase().includes(filter);
    };
  } 

}