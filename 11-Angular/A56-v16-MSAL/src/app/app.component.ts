import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RxjsDemoComponent } from './rxjs-demo/rxjs-demo.component'; // Import your new component

@Component({
  selector: 'app-root',
  standalone: true, // <--- app.component is standalone
  imports: [RouterOutlet, RxjsDemoComponent], // <--- RxjsDemoComponent MUST be standalone
  template: `
    <app-rxjs-demo></app-rxjs-demo>
  `,
  styles: []
})
export class AppComponent {
  title = 'rxjs-angular16-standalone';
}