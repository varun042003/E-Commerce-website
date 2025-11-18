import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterLink],
  providers: [AuthService],
  template: `
  <div class="max-w-md mx-auto p-8 lg:p-10 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 animate-fadeIn">
    <div class="text-center mb-8">
      <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center">
        <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
        </svg>
      </div>
      <h2 class="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Create Account</h2>
      <p class="text-neutral-600">Join us and start shopping</p>
    </div>
    <form (submit)="register($event)">
      <div class="space-y-5">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <input name="name" type="text" placeholder="John Doe" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
          <input name="email" type="email" placeholder="you@example.com" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
          <input name="password" type="password" placeholder="••••••••" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required />
        </div>
        <button class="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200">Create Account</button>
        <div class="text-center text-sm text-neutral-600">
          Already have an account? <a routerLink="/login" class="text-blue-600 font-semibold hover:text-blue-700">Sign in</a>
        </div>
      </div>
    </form>
  </div>
  `
})
export class RegisterComponent {
  constructor(private auth: AuthService, private cartService: CartService, private router: Router) {}

  register(event: Event) {
    event.preventDefault();
    const target = event.target as HTMLFormElement;
    const name = (target.elements.namedItem('name') as HTMLInputElement).value;
    const email = (target.elements.namedItem('email') as HTMLInputElement).value;
    const password = (target.elements.namedItem('password') as HTMLInputElement).value;

    this.auth.register(name, email, password).subscribe((res: any) => {
      if (res?.token) {
        localStorage.setItem('token', res.token);
        this.cartService.loadCartCount();
        alert('✓ Registration successful!');
        this.router.navigate(['/']);
      } else {
        alert('Registered successfully! Please login.');
        this.router.navigate(['/login']);
      }
    }, (err: any) => alert(err.error?.message || 'Registration failed'));
  }
}
