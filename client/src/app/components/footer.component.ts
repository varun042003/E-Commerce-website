import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer class="bg-gradient-to-r from-blue-50/50 to-cyan-50/50 border-t border-white/50 py-8 backdrop-blur-sm">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="text-sm text-neutral-600">
          © 2025 VarunStore. All rights reserved.
        </div>
        <div class="flex gap-4 text-sm text-neutral-500">
          <a href="#" class="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-blue-600 transition-colors">Terms</a>
          <a href="#" class="hover:text-blue-600 transition-colors">Contact</a>
        </div>
      </div>
    </div>
  </footer>
  `
})
export class FooterComponent {}
