import { Component, EventEmitter, Output} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserCreate } from '../model/userCreate.model';
;


@Component({
    standalone: true,
    selector: 'user-group-create',
    templateUrl: './user-create.component.html',
    styleUrls: ['./user-create.component.css'],
    imports: [MatSnackBarModule, ReactiveFormsModule]
  })

  export class UserCreateComponent {

    constructor(private dialogRef: MatDialogRef<UserCreateComponent>, public snackBar: MatSnackBar) {}

    @Output()
      userCreated = new EventEmitter<UserCreate>();


    applyForm = new FormGroup({
      name: new FormControl('', Validators.required),
      vorname: new FormControl('', Validators.required),
      nachname: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required)
    }
  );

  openSnackBar(message: string) {
    this.snackBar.open("Created Album: " +message, "close", {
      duration: 2000,
    });
  }
  

  submitApplication(): void {

    const name = this.applyForm.value.name ?? ''; 
    const vorname = this.applyForm.value.vorname ?? '';
    const nachname = this.applyForm.value.nachname ?? '';
    const email = this.applyForm.value.email ?? '';

    console.log("user created", name);
    const newUser : UserCreate= {
        name: name,
        vorname: vorname,
        nachname: nachname,
        email: email,
    };
    this.userCreated.emit(newUser ?? '');
    this.dialogRef.close(); 
  }
}

function userDetail(name: string | null | undefined, vorname: string | null | undefined, nachname: string | null | undefined, email: string | null | undefined) {
    throw new Error('Function not implemented.');
}
