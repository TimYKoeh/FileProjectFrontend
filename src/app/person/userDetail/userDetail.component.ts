import { ChangeDetectionStrategy, Component, Input} from '@angular/core';
import { userDetail } from '../model/userDetail.model';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'person',
  standalone: true,
  templateUrl: './userDetail.component.html',
  styleUrls: ['./userDetail.component.css'],
  imports: [MatIconModule, FormsModule, CdkStepperModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush


})
export class userDetailComponent{


  @Input()
  editedPerson!: userDetail;

  editMode: boolean = false;
  editingChanges: boolean = false;

  toggleEdit() {
    this.editMode = !this.editMode;
    this.editingChanges = false;
  }

  saveChanges() {
    //in arbeit...
  }
}
