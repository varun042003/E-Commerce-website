import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="p-8 lg:p-10 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 animate-fadeIn">
    <h2 class="text-4xl mb-6 font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Your Cart</h2>
    <div *ngIf="items.length > 0; else empty">
      <div class="space-y-4">
        <div *ngFor="let item of items" class="flex flex-col sm:flex-row items-center gap-4 p-5 bg-gradient-to-r from-white/50 to-blue-50/30 rounded-2xl border border-white/50 hover:shadow-lg transition-all duration-200">
          <img [src]="item.imageUrl || 'https://via.placeholder.com/200'" class="w-28 h-28 rounded-2xl object-cover shadow-md" />
          <div class="flex-1 text-center sm:text-left">
            <div class="font-bold text-lg text-gray-800">{{item.name}}</div>
            <div class="text-blue-600 font-semibold text-xl mt-1">₹{{item.price | number:'1.0-0'}}</div>
          </div>
          <div class="flex items-center gap-3">
            <label class="text-sm text-neutral-600 font-medium">Qty:</label>
            <input type="number" min="1" [value]="item.quantity" (change)="updateQty(item, $any($event.target).value)" class="w-20 rounded-xl border-2 border-blue-200 px-3 py-2 text-center font-semibold focus:border-blue-400 focus:ring-2 focus:ring-blue-200 transition-all" />
          </div>
          <button (click)="remove(item)" class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200">Remove</button>
        </div>
      </div>

      <div class="mt-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200">
        <div class="flex items-center justify-between mb-4">
          <span class="text-lg text-neutral-600 font-medium">Subtotal:</span>
          <span class="text-2xl font-bold text-gray-800">₹{{total | number:'1.0-0'}}</span>
        </div>
        <div class="flex items-center justify-between mb-6">
          <span class="text-lg text-neutral-600 font-medium">Shipping:</span>
          <span class="text-xl font-semibold text-green-600">FREE</span>
        </div>
        <div class="border-t-2 border-blue-200 pt-4 mb-6">
          <div class="flex items-center justify-between">
            <span class="text-xl font-bold text-gray-800">Total:</span>
            <span class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">₹{{total | number:'1.0-0'}}</span>
          </div>
        </div>
        <button (click)="checkout()" class="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200">Proceed to Checkout</button>
      </div>
    </div>

    <ng-template #empty>
      <div class="text-center py-20">
        <svg class="w-24 h-24 mx-auto mb-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
        </svg>
        <p class="text-xl text-neutral-600 font-medium">Your cart is empty.</p>
        <a routerLink="/" class="inline-block mt-6 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200">Start Shopping</a>
      </div>
    </ng-template>
  </div>
  `
})
export class CartComponent implements OnInit {
  items: any[] = [];
  total = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh() {
    fetch(`${(window as any).API_URL || 'http://localhost:5001/api'}/cart`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then((r) => r.json())
      .then((res) => {
        this.items = res;
        this.total = this.items.reduce((s, i) => s + i.price * i.quantity, 0);
        this.cartService.loadCartCount();
      })
      .catch((err) => console.error(err));
  }

  updateQty(item: any, newQty: number) {
    const q = Number(newQty);
    if (q < 1) return;

    // client-only: remove then re-add adjusted quantity or integrate a proper update route
    fetch(`${(window as any).API_URL || 'http://localhost:5001/api'}/cart/remove/${item.productId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(() =>
        fetch(`${(window as any).API_URL || 'http://localhost:5001/api'}/cart/add`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
          body: JSON.stringify({ productId: item.productId, quantity: q })
        })
      )
      .then(() => this.refresh());
  }

  remove(item: any) {
    fetch(`${(window as any).API_URL || 'http://localhost:5001/api'}/cart/remove/${item.productId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(() => this.refresh())
      .catch((err) => console.error(err));
  }

  checkout() {
    window.location.href = '/checkout';
  }
}
