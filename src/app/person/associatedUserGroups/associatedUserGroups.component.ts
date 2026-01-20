import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { UserGroup } from 'src/app/user-group/model/user-group';

@Component({
  selector: 'associatedUserGroups',
  standalone: true,
  templateUrl: './associatedUserGroups.component.html',
  styleUrls: ['./associatedUserGroups.component.css'],
  imports: [CommonModule, MatToolbarModule, MatListModule, MatCheckboxModule]
})
export class associatedUserGroups {
  @Input() userId!: string;
  @Input() allGroups!: UserGroup[];  // This is now just an array, not an observable
  @Input() associatedGroups!: UserGroup[];  // This is also an array

  @Output() toggleGroup = new EventEmitter<{ group: UserGroup, isChecked: boolean }>();

  toggleAssociation(group: UserGroup, isChecked: boolean): void {
    console.log("userGroup gets emitted");
    this.toggleGroup.emit({ group, isChecked });
  }

  isAssociated(group: UserGroup): boolean {
    return this.associatedGroups.some(associatedGroup => associatedGroup.uuid === group.uuid);
  }
}
