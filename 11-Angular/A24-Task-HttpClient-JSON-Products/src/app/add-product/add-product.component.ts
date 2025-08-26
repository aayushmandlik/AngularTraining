import { Component } from '@angular/core';
import { Products, ProductsService } from '../products.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
  createdProduct:Products | undefined
  service: ProductsService;
  ceatedFlag:boolean = false;
  constructor(service: ProductsService){
    this.service=service;
  }

  ngOnInit(): void {
    
  }

  add(data:any){
    this.createdProduct = new Products(data.pid,data.pname,data.pprice);
    this.service.add(this.createdProduct);
    this.ceatedFlag=true;
  }

}
