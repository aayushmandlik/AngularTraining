import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  //templateUrl: './app.component.html',
  template: ' <body><h2> This is {{name.toUpperCase()}} \
  </h2>  <br>This is PropertyBinding <img [src] = "imageUrl" alt = "No Pictures" />  <br> \
  <button (click) = "myClick()">Click Me</button><br>{{greeting}} \
  <h2>Write Something:</h2><input [(ngModel)] = "name1" type ="text"> {{name1}}</body>',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A11-Task-All-DataBindings';
  name = 'Interpolation';
  public name1 = ' ';
  imageUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROSVsyTE3Rq2DeKnZ9DvrUCTjEv6k0NTDNvw&s';
  public greeting = '';

  myClick(){
    this.greeting = 'This is Event Binding';
  }

}