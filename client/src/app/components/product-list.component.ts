import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { ProductItemComponent } from './product-item.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductItemComponent],
  providers: [ProductService],
  template: `
  <section class="animate-fadeIn">
    <div class="mb-8 text-center">
      <h2 class="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">Featured Products</h2>
      <p class="text-neutral-600 text-lg">Discover our exclusive collection</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
      <app-product-item
        *ngFor="let product of products; let i = index"
        [product]="product"
        [style.animation-delay.ms]="i * 100"
        (add)="addToCart(product)"
        (view)="view(product)"></app-product-item>
    </div>
  </section>
  `
})
export class HomeComponent implements OnInit {
  products: any[] = [];

  constructor(private productService: ProductService, private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.productService.getAllProducts().subscribe({
      next: (res) => {
        this.products = res;
        // Auto-seed if no products found
        if (res.length === 0) {
          console.log('No products found, seeding database...');
          fetch(`${(window as any).API_URL || 'http://localhost:5001/api'}/products/seed`, {
            method: 'POST'
          })
            .then(() => {
              console.log('Products seeded, reloading...');
              this.productService.getAllProducts().subscribe((products) => (this.products = products));
            })
            .catch((err) => console.error('Failed to seed products:', err));
        }
      },
      error: (err) => console.error('Failed to load products:', err)
    });
  }

  addToCart(product: any) {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add items to cart');
      this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(product._id, 1).subscribe({
      next: () => alert('✓ Added to cart successfully!'),
      error: (err) => {
        if (err.status === 401 || err.status === 403) {
          alert('Session expired. Please login again.');
          localStorage.removeItem('token');
          this.router.navigate(['/login']);
        } else {
          alert('Could not add to cart');
        }
      }
    });
  }

  view(product: any) {
    this.router.navigate(['/products', product._id]);
  }
}
