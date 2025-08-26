import { Component } from '@angular/core';   

@Component({
  selector: 'app-root',
  //templateUrl: './app.component.html',
  template: '<img [src] = "imageUrl" alt="No Pictures" />',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A8-OneWay-PropertyBinding';
  imageUrl = "assets/ram.jpg";
  isDisabled = false;
}
