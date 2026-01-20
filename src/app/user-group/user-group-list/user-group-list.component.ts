import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { UserGroupCreateComponent } from '../user-group-create/user-group-create.component';
import { UserGroup } from '../model/user-group';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'user-group-list',
  standalone: true,
  templateUrl: `./user-group-list.component.html`,
  styleUrls: ['./user-group-list.component.css'],
  imports: [MatSortModule, MatButtonModule, MatDialogModule, MatIconModule, CommonModule, MatTableModule]
})
export class UserGroupListComponent {
  @Input()
  set list(data: UserGroup[] | null) {
    console.log('🔄 Received new user group list:', data); // Debugging
    this.dataSource.data = data || [];
  }

  @Output() onCreate = new EventEmitter<string>();
  @Output() onDelete = new EventEmitter<string>();

  dataSource: MatTableDataSource<UserGroup> = new MatTableDataSource<UserGroup>();
  displayedColumns = ['name', 'uuid', 'delete'];

  @ViewChild(MatSort) sort!: MatSort;

  constructor(public dialog: MatDialog) {}

  ngAfterViewInit() {
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }

  openUserGroupCreateDialog(): void {
    const dialogRef = this.dialog.open(UserGroupCreateComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });

    dialogRef.componentInstance.userGroupCreated.subscribe((name: string) => {
      this.submitApplication(name);
    });
  }

  submitApplication(name: string): void {
    console.log('🔼 Emitting new user group creation:', name);
    this.onCreate.emit(name);
  }

  search(event: any): void {
    const searchTerm = event.target.value.trim().toLowerCase();
    this.dataSource.filter = searchTerm;
  }
}
