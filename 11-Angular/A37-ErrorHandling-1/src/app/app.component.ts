// app.component.ts

//Arithmetic Exception  
import { Component } from '@angular/core';
 
// app.component.ts (continue or new section)
@Component({
  selector: 'app-root',
  template: `
    <h3>Arithmetic Exception Example</h3>
    <button (click)="divideNumbers()">Divide {{num}} / {{divisor}}</button>
    <p *ngIf="mathError" style="color: red;">{{ mathError }}</p>
    <p *ngIf="result" style="color: red;">Result: {{ result }}</p>
  `
})
export class AppComponent {
  mathError: string = '';
  result: number=0
  num:number=100;
  divisor:number=0
  divideNumbers() {
    this.mathError = '';
    try {

      if (this.divisor === 0) {
        throw new Error('Cannot divide by zero!');
      }

      this.result = this.num / this.divisor;
      console.log('Result:', this.result);
    } catch (err: any) {
      this.mathError = err.message;
    }
  }
}
