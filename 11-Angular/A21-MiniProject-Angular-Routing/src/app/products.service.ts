import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  http: HttpClient;
  products: Product[] = [];
  cart: Product[] = [];
  fetched: boolean = false;

  constructor(http: HttpClient) {
    this.http = http;
  }

  fetchProducts() {
    this.http.get('/assets/products.json').subscribe((data: any) => {
      if (!this.fetched) {
        this.myConvert(data);
        this.fetched = true;
      }
    });
  }

  myConvert(data: any) {
    for (let p of data) {
      let prod = new Product(
        p.id,
        p.productImage,
        p.productName,
        p.productCategory,
        p.productPrice,
        p.rating,
        p.quantity
      );
      this.products.push(prod);
    }
  }

  getProducts(): Product[] {
    return this.products;
  }

    addToCart(product: Product) {
    const cartItem = this.cart.find(item => item.id === product.id);
    if (cartItem) {
      cartItem.quantity = product.quantity;
    } else if (product.quantity > 0) {
      this.cart.push({ ...product });
    }
    // Remove items with quantity 0
    this.cart = this.cart.filter(item => item.quantity > 0);
  }

  getCart(): Product[] {
    return this.cart;
  }

}


export class Product {
  id: number;
  productImage: string;
  productName: string;
  productCategory: string;
  productPrice: number;
  rating: number;
  quantity: number;

  constructor(
    id: number,
    productImage: string,
    productName: string,
    productCategory: string,
    productPrice: number,
    rating: number,
    quantity: number
  ) {
    this.id = id;
    this.productImage = productImage;
    this.productName = productName;
    this.productCategory = productCategory;
    this.productPrice = productPrice;
    this.rating = rating;
    this.quantity = quantity;
  }
}
