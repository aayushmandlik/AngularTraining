import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  // template:'<h2 *ngIf = "displayName">StructuredDirectives</h2>',
  // template:'<div [ngSwitch]="color"><div *ngSwitchCase="\'red\'"> Red Color </div></div>',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A12-StructuralDirectives';
  displayName = true;
  public color="red"
  isLoggedin = true;
  fruits=['Apple','Banana','Mango']
}
