import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [AuthService],
  template: `
  <header class="sticky top-0 z-30 backdrop-blur-xl bg-white/40 border-b border-white/50 shadow-lg">
    <div class="container mx-auto px-4 py-5 flex items-center justify-between">
      <a routerLink="/" class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent hover:scale-105 transition-transform">VarunStore</a>

      <nav class="flex gap-2 items-center">
        <a routerLink="/" class="px-4 py-2.5 rounded-xl hover:bg-white/30 transition-all duration-200 font-medium">Home</a>
        <a routerLink="/" class="px-4 py-2.5 rounded-xl hover:bg-white/30 transition-all duration-200 font-medium">Products</a>
        <a routerLink="/cart" class="px-4 py-2.5 rounded-xl hover:bg-white/30 transition-all duration-200 font-medium flex items-center gap-2 relative">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          Cart
          <span *ngIf="(cartCount$ | async) as count" [class.opacity-0]="count === 0" class="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg transition-opacity">{{count}}</span>
        </a>
        <ng-container *ngIf="!auth.isLoggedIn(); else logged">
          <a routerLink="/login" class="ml-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200">Login</a>
        </ng-container>
        <ng-template #logged>
          <button (click)="logout()" class="ml-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200">Logout</button>
        </ng-template>
      </nav>
    </div>
  </header>
  `
})
export class HeaderComponent implements OnInit {
  cartCount$ = this.cartService.cartCount$;

  constructor(public auth: AuthService, private cartService: CartService) {}

  ngOnInit() {
    this.cartService.loadCartCount();
  }

  logout() {
    this.auth.logout();
    this.cartService.loadCartCount();
  }
}
