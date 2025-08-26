import { Component,OnInit } from '@angular/core';
import { Product,ProductsService } from '../products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cardcontainer',
  templateUrl: './cardcontainer.component.html',
  styleUrls: ['./cardcontainer.component.css']
})
export class CardcontainerComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string = '';
  search: string = '';

  constructor(private productService: ProductsService, private router: Router) {}

  ngOnInit(): void {
    this.productService.fetchProducts();
    setTimeout(() => {
      this.products = this.productService.getProducts();
      this.filteredProducts = this.getLimitedProducts();
    }, 500);
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredProducts = this.getLimitedProducts();
  }

  filterProducts(): void {
    this.filteredProducts = this.getLimitedProducts();
  }

  private getLimitedProducts(): Product[] {
    // Apply search filter first
    let filtered = this.products.filter(product =>
      product.productName.toLowerCase().includes(this.search.toLowerCase())
    );

    if (this.selectedCategory) {
      // Filter by selected category and take first 3 products
      return filtered
        .filter(product => product.productCategory === this.selectedCategory)
        .slice(0, 3);
    }
    // Group by category, take first 3 per category, and flatten
    const categories = [...new Set(filtered.map(p => p.productCategory))];
    return categories
      .flatMap(category =>
        filtered
          .filter(product => product.productCategory === category)
          .slice(0, 3)
      );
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
    if (product.quantity > 0) {
      this.productService.addToCart(product);
      this.router.navigate(['/cart']);
    } else {
      alert('Please select a quantity before adding to cart');
    }
  }
}