import { Component,OnInit } from '@angular/core';
import { Product,ProductsService } from '../products.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = '';

  constructor(private productService: ProductsService, private router: Router) {}

  ngOnInit(): void {
    this.productService.fetchProducts();
    setTimeout(() => {
      this.products = this.productService.getProducts();
      this.filteredProducts = this.products;
      this.categories = [...new Set(this.products.map(product => product.productCategory))];
    }, 500);
  }

  filterProducts(): void {
    if (this.selectedCategory) {
      this.filteredProducts = this.products.filter(
        product => product.productCategory === this.selectedCategory
      );
    } else {
      this.filteredProducts = this.products;
    }
  }

  incrementQuantity(product: Product): void {
    product.quantity++;
  }

  decrementQuantity(product: Product): void {
    if (product.quantity > 0) {
      product.quantity--;
    }
  }

  onClick(product: Product): void {
    this.productService.addToCart(product);
    this.router.navigate(['/cart']);
  }
}