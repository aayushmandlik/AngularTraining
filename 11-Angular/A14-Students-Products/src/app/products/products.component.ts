import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  products: Product[] = [
    {productName: "Laptop",productno:100},
    {productName: "Mouse",productno:200}
  ]
}

class Product{
  productName: string="";
  productno: number=0;
}
