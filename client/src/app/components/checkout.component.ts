import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="p-8 lg:p-12 bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 max-w-3xl mx-auto animate-fadeIn">
    <div class="mb-8">
      <h2 class="text-4xl mb-2 font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Checkout</h2>
      <p class="text-neutral-600">Complete your order with secure payment</p>
    </div>

    <form (submit)="submit($event)">
      <div class="space-y-5">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
          <input name="fullName" placeholder="Rajesh Kumar" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required>
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Address Line 1</label>
          <input name="address1" placeholder="Flat 101, Krishna Apartments" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required>
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Address Line 2 (Optional)</label>
          <input name="address2" placeholder="MG Road, Koramangala" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all">
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">City</label>
          <input name="city" placeholder="Bangalore" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">State</label>
            <select name="state" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required>
              <option value="">Select State</option>
              <option value="AN">Andaman and Nicobar Islands</option>
              <option value="AP">Andhra Pradesh</option>
              <option value="AR">Arunachal Pradesh</option>
              <option value="AS">Assam</option>
              <option value="BR">Bihar</option>
              <option value="CH">Chandigarh</option>
              <option value="CT">Chhattisgarh</option>
              <option value="DN">Dadra and Nagar Haveli</option>
              <option value="DD">Daman and Diu</option>
              <option value="DL">Delhi</option>
              <option value="GA">Goa</option>
              <option value="GJ">Gujarat</option>
              <option value="HR">Haryana</option>
              <option value="HP">Himachal Pradesh</option>
              <option value="JK">Jammu and Kashmir</option>
              <option value="JH">Jharkhand</option>
              <option value="KA" selected>Karnataka</option>
              <option value="KL">Kerala</option>
              <option value="LA">Ladakh</option>
              <option value="LD">Lakshadweep</option>
              <option value="MP">Madhya Pradesh</option>
              <option value="MH">Maharashtra</option>
              <option value="MN">Manipur</option>
              <option value="ML">Meghalaya</option>
              <option value="MZ">Mizoram</option>
              <option value="NL">Nagaland</option>
              <option value="OR">Odisha</option>
              <option value="PY">Puducherry</option>
              <option value="PB">Punjab</option>
              <option value="RJ">Rajasthan</option>
              <option value="SK">Sikkim</option>
              <option value="TN">Tamil Nadu</option>
              <option value="TG">Telangana</option>
              <option value="TR">Tripura</option>
              <option value="UP">Uttar Pradesh</option>
              <option value="UT">Uttarakhand</option>
              <option value="WB">West Bengal</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">PIN Code</label>
            <input name="postalCode" placeholder="560034" maxlength="6" pattern="[0-9]{6}" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required>
          </div>
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
          <input name="phone" type="tel" placeholder="+91 98765 43210" pattern="[+]?[0-9]{10,13}" class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 transition-all" required>
        </div>
        
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">Country</label>
          <input name="country" value="India" readonly class="w-full rounded-xl border-2 border-gray-200 px-4 py-3 bg-gray-50 text-gray-600" required>
        </div>

        <div class="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200">
          <div class="flex items-center gap-3 mb-3">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
            <div class="font-semibold text-gray-800">Secure Payment</div>
          </div>
          <p class="text-sm text-neutral-600 mb-4">Your payment information is encrypted and secure. We accept UPI, Cards, Net Banking & Wallets</p>
          <button class="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-200">Place Order (Cash on Delivery)</button>
        </div>
      </div>
    </form>

  </div>
  `
})
export class CheckoutComponent {
  submit(event: Event) {
    event.preventDefault();
    const target = event.target as HTMLFormElement;
    const data = {
      shippingAddress: {
        fullName: (target.elements.namedItem('fullName') as HTMLInputElement).value,
        address1: (target.elements.namedItem('address1') as HTMLInputElement).value,
        address2: (target.elements.namedItem('address2') as HTMLInputElement)?.value || '',
        city: (target.elements.namedItem('city') as HTMLInputElement).value,
        state: (target.elements.namedItem('state') as HTMLSelectElement).value,
        postalCode: (target.elements.namedItem('postalCode') as HTMLInputElement).value,
        phone: (target.elements.namedItem('phone') as HTMLInputElement).value,
        country: 'India'
      }
    };

    fetch(`${(window as any).API_URL || 'http://localhost:5001/api'}/orders/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: JSON.stringify(data)
    })
      .then((r) => r.json())
      .then((res) => {
        alert('🎉 Order placed successfully! Your order will be delivered soon.');
        window.location.href = '/';
      })
      .catch((err) => alert('Error placing order. Please try again.'));
  }
}
