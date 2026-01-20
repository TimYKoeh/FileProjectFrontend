import { Component, Output, EventEmitter} from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
    standalone: true,
    selector: 'album-create',
    templateUrl: './album-create.component.html',
    styleUrls: ['./album-create.component.css'],
    imports: [MatSnackBarModule,  ReactiveFormsModule]
})

export class AlbumCreateComponent {
  
  constructor(private dialogRef: MatDialogRef<AlbumCreateComponent>, public snackBar: MatSnackBar) {}

  @Output()
  albumCreated = new EventEmitter<string>(); 

  applyForm = new FormGroup({
    name: new FormControl('', Validators.required)
  });

  openSnackBar(message: string) {
    this.snackBar.open("Created Album: " +message, "close", {
      duration: 2000,
    });
  }
  

  submitApplication(): void {
    const name = this.applyForm.value.name;
    console.log("Album created", name);
    this.albumCreated.emit(name ?? '');
    this.dialogRef.close(); 
  }
}
