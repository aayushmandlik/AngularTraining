import { Component, OnInit } from '@angular/core';
import { Products,ProductsService } from '../products.service';
@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css']
})
export class ProductsListComponent implements OnInit{
  service:ProductsService;
  products:Products[]=[];

  constructor(service:ProductsService){
    this.service = service;
  }

  ngOnInit(): void {
    this.service.fetchProducts();
    this.products = this.service.getProducts();
  }
  delete(id:number){
    this.service.delete(id);
    this.products = this.service.getProducts();
  }
}
