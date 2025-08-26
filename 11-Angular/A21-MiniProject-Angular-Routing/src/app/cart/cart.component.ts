import { Component,OnInit } from '@angular/core';
import { Product,ProductsService } from '../products.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: Product[] = [];
  hasItemsInCart: boolean = false;

  constructor(private productService: ProductsService) {}

  ngOnInit(): void {
    this.cart = this.productService.getCart();
    this.hasItemsInCart = this.cart.some(product => product.quantity > 0);
  }

  calculateTotal(): number {
    return this.cart.reduce((total, product) => total + (product.productPrice * product.quantity), 0);
  }
}
