import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="group bg-white/80 backdrop-blur-sm p-5 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-white/50 animate-fadeIn flex flex-col"> 
    <div class="overflow-hidden rounded-2xl mb-4 relative aspect-square">
      <img [src]="product.imageUrl || 'https://via.placeholder.com/300'" alt="{{product.name}}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      <div class="absolute top-2 right-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs px-3 py-1 rounded-full font-semibold">New</div>
    </div>
    <h3 class="text-xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">{{product.name}}</h3>
    <p class="text-2xl font-bold text-blue-600 mb-4">₹{{product.price | number:'1.0-0'}}</p>
    <div class="flex gap-2">
      <button (click)="view.emit()" class="flex-1 px-4 py-2.5 rounded-xl border-2 border-blue-200 bg-white hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 font-medium text-blue-700">View</button>
      <button (click)="add.emit()" class="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200">Add to cart</button>
    </div>
  </div>
  `
})
export class ProductItemComponent {
  @Input() product: any;
  @Output() add = new EventEmitter<void>();
  @Output() view = new EventEmitter<void>();
}
