import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
  <div class="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
    <app-header></app-header>

    <main class="flex-1 container mx-auto px-4 py-8 lg:py-12">
      <router-outlet></router-outlet>
    </main>

    <app-footer></app-footer>
  </div>
  `
})
export class AppComponent {}
