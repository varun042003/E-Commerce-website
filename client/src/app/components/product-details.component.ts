import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  providers: [ProductService],
  template: `
  <div *ngIf="product" class="p-8 lg:p-12 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 animate-fadeIn">
    <div class="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div class="overflow-hidden rounded-3xl shadow-xl">
        <img [src]="product.imageUrl || 'https://via.placeholder.com/500'" class="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
      </div>

      <div class="flex flex-col justify-center">
        <div class="inline-block px-4 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-full text-sm font-semibold mb-4 w-fit">Premium Quality</div>
        <h2 class="text-4xl lg:text-5xl font-bold mb-4 text-gray-800">{{product.name}}</h2>
        <p class="text-neutral-600 mb-6 text-lg leading-relaxed">{{product.description}}</p>
        <div class="mb-8">
          <span class="text-sm text-neutral-500 block mb-1">Price</span>
          <div class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">₹{{product.price | number:'1.0-0'}}</div>
        </div>

        <div class="flex gap-3">
          <button (click)="addToCart(product)" class="flex-1 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200">Add to cart</button>
          <button (click)="back()" class="px-8 py-4 rounded-xl border-2 border-gray-300 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 font-semibold">Back</button>
        </div>
      </div>
    </div>
  </div>

  <div *ngIf="!product" class="flex items-center justify-center py-20">
    <div class="text-center">
      <div class="inline-block w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p class="text-neutral-600 font-medium">Loading product...</p>
    </div>
  </div>
  `
})
export class ProductDetailsComponent implements OnInit {
  product: any;

  constructor(private route: ActivatedRoute, private productService: ProductService, private cartService: CartService, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.productService.getProductById(id).subscribe((res) => (this.product = res));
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

  back() {
    this.router.navigate(['/']);
  }
}
