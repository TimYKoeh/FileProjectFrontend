import { AfterViewInit, Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild, NgModule } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { User } from '../model/user.model';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';
import { UserCreateComponent } from '../user-create/user-create.component';
import { UserCreate } from '../model/userCreate.model';
import { CommonModule, NgIf } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'user-list',
  standalone: true,
  templateUrl: `./user-list.component.html`,
  styleUrls: ['./user-list.component.css'],
  imports: [MatButtonModule, MatSortModule, MatDialogModule, MatIconModule, MatTableModule, CommonModule]
})
export class UserListComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() set list(data: User[] | null) {
    this.dataSource.data = data || [];
  }

  @Output() onCreate = new EventEmitter<UserCreate>();
  @Output() onDelete = new EventEmitter<string>();
  @Output() onSearch = new EventEmitter<string>();

  searchSubject$ = new Subject<string>();
  destroy$ = new Subject<void>();
  
  selectedUserId: string | null = null; 

  dataSource: MatTableDataSource<User> = new MatTableDataSource<User>();
  displayedColumns = ['name', 'uuid', 'delete'];

  @ViewChild(MatSort) sort!: MatSort;

  constructor(public dialog: MatDialog, private router: Router) {}


  ngOnInit(): void {
    this.searchSubject$.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe((searchTerm: string) => {
      console.log("Search begins: " + searchTerm);
      this.onSearch.emit(searchTerm);
    });
  }

  ngAfterViewInit() {
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleShowSpecificUser(user: User): void {
    if (this.selectedUserId === user.uuid) {

      this.selectedUserId = null;
      this.router.navigate(['/user']);
    } else {

      this.selectedUserId = user.uuid;
      this.router.navigate(['/user', user.uuid], { replaceUrl: true });
    }
  }
  
  
  

  openUserCreateDialog(): void {
    const dialogRef = this.dialog.open(UserCreateComponent, {
      width: '400px',
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
    });

    dialogRef.componentInstance.userCreated.subscribe((newUser: UserCreate) => {
      this.submitApplication(newUser);
    });
  }

  submitApplication(newUser: UserCreate): void {
    this.onCreate.emit(newUser);
  }

  search(event: any): void {
    this.searchSubject$.next(event.target.value.trim().toLowerCase());
  }
}
