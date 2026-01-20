import { Component} from '@angular/core';


@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './home.component.html',
  
  styleUrls: ['./home.component.css'],
  imports: [],
})
export class HomeComponent {
title = 'Home';

  constructor(){

  }
}

