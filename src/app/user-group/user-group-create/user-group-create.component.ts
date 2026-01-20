import { Component, EventEmitter, Output} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
;


@Component({
    standalone: true,
    selector: 'user-group-create',
    templateUrl: './user-group-create.component.html',
    styleUrls: ['./user-group-create.component.css'],
    imports: [MatSnackBarModule, ReactiveFormsModule]
  })

  export class UserGroupCreateComponent {

    constructor(private dialogRef: MatDialogRef<UserGroupCreateComponent>, public snackBar: MatSnackBar) {}

    @Output()
      userGroupCreated = new EventEmitter<string>();


    applyForm = new FormGroup({
      name: new FormControl('', Validators.required)
    }
  );

  openSnackBar(message: string) {
    this.snackBar.open("Created Album: " +message, "close", {
      duration: 2000,
    });
  }
  

  submitApplication(): void {
    const name = this.applyForm.value.name;
    console.log("Album created", name);
    this.userGroupCreated.emit(name ?? '');
    this.dialogRef.close(); 
  }
}