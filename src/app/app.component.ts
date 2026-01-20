import { Component } from '@angular/core';
import {CommonModule} from '@angular/common'
import { RouterModule} from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';


@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  
  styleUrls: ['./app.component.css'],
  imports: [ RouterModule, CommonModule, MatToolbarModule],
})
export class AppComponent {
title = 'Home';
}
