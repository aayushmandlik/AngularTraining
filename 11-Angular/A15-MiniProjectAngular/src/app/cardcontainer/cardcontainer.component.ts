import { Component } from '@angular/core';

@Component({
  selector: 'app-cardcontainer',
  templateUrl: './cardcontainer.component.html',
  styleUrls: ['./cardcontainer.component.css']
})
export class CardcontainerComponent {
    products: Products[] = [
      {productImage: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        productName: "Essence Mascara Lash Princess",
        productCategory: "Beauty",
        productPrice: 199,
        rating: 2.5,
        quantity: 0
      },
      {productImage: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
        productName: "Eyeshadow Palette with Mirror",
        productCategory: "Beauty",
        productPrice: 899,
        rating: 5,
        quantity: 0
      },
      {productImage: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
        productName: "Powder Canister",
        productCategory: "Beauty",
        productPrice: 399,
        rating: 4.5,
        quantity: 0
      },
      {productImage: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
        productName: "Red Lipstick",
        productCategory: "Beauty",
        productPrice: 499,
        rating: 3.5,
        quantity: 0
      },
      {productImage: "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
        productName: "Red Nail Polish",
        productCategory: "Beauty",
        productPrice: 299,
        rating: 3.5,
        quantity: 0
      },
      {productImage: "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
        productName: "Calvin Klein CK One",
        productCategory: "Fragrances",
        productPrice: 800,
        rating: 4.5,
        quantity: 0
      }
    ];

    get hasItemsInCart(): boolean {
      return this.products.some(p => p.quantity > 0);
    }

    incrementQuantity(product: Products) {
      product.quantity++;
    }

    decrementQuantity(product: Products) {
      if (product.quantity > 0) {
        product.quantity--;
      }
    }

    onClick(product: Products) {
      if (product.quantity > 0) {
        alert(`${product.quantity} ${product.productName} Added to Cart`);
      } else {
        alert("Please select a quantity before adding to cart");
      }
    }

    calculateTotal(): number {
      return this.products.reduce((total, product) => total + (product.quantity * product.productPrice), 0);
    }
}

class Products {
  productImage: string = "";
  productName: string = "";
  productCategory: string = "";
  productPrice: number = 0;
  rating: number = 0;
  quantity: number = 0;
}