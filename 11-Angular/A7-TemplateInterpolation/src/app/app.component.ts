import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  //templateUrl: './app.component.html',
  template: '<h1>Welcome to {{title}}</h1><br> {{title}}<br> {{title}} {{2+2}}<br> {{"Welcome : "+title}}<br> {{name.length}}<br> <h2>{{name.toUpperCase()}}</h2><br> Hello {{10+10}}',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A7-Template-Interpolation';
  name = "OneWay Data Binding"
}