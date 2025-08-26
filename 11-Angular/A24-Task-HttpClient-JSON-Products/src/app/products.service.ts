import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  http:HttpClient;
  products: Products[] = []
  constructor(http:HttpClient) {
    this.http = http;
  }

  fetched:boolean=false;
  fetchProducts(){
    this.http.get('/assets/products.json').subscribe(data=>{
      if(!this.fetched){
        this.myConvert(data);
        this.fetched=true;
      }
    })
  }
  myConvert(data:any){
    for(let p of data){
      let prod = new Products(p.id,p.name,p.price);
      this.products.push(prod)
    }
  }
  getProducts():Products[]{
    return this.products
  }
  delete(pid:number){
    let foundIndex:number = -1;
    for(let i=0;i<this.products.length;i++){
      let p = this.products[i];
      if(pid==p.id){
        foundIndex=i;
        break;
      }
    }
    this.products.splice(foundIndex,1);
  }
  add(p:Products){
    this.products.push(p);
  }
}

export class Products{
  id:number;
  name:string;
  price:number;

  constructor(id:number,name:string,price:number){
    this.id=id;
    this.name=name;
    this.price=price;
  }
}