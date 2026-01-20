import { CdkStepper, CdkStepperModule } from "@angular/cdk/stepper";
import { NgTemplateOutlet } from "@angular/common";
import { Component } from "@angular/core";

@Component({
    selector: 'customStepper',
    templateUrl: './costumeStepper.html',
    styleUrl: './costumeStepper.css',
    providers: [{provide: CdkStepper, useExisting: CustomStepper}],
    standalone: true,
    imports: [NgTemplateOutlet, CdkStepperModule],
  })
  export class CustomStepper extends CdkStepper {
    selectStepByIndex(index: number): void {
      this.selectedIndex = index;
    }
  }