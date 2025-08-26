import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A4-Products-Task1';
  products: Product[] = [
    {id:"101",productName:"Chips",price:50},
    {id:"102",productName: "Deodrant",price:150},
    {id:"103",productName: "Face Wash",price:200}
  ]
  getGreeting(): string{
  var name1="Ravi";
  return name1;
  }
  getCurrentDate(){
    return new Date().toDateString();
  }
}
export class Product{
  id:string="";
  productName:string="";
  price:number=0;
}
