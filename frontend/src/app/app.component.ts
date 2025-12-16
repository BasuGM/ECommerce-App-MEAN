import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <header>
      <div class="container">
        <h1>E-commerce Store</h1>
        <nav>
          <a routerLink="/">Home</a>
          <a routerLink="/products">Products</a>
        </nav>
      </div>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer>
      <div class="container">
        <p>&copy; 2025 E-commerce Store. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    header {
      background: #333;
      color: white;
      padding: 1rem 0;
      margin-bottom: 2rem;
    }
    header h1 {
      display: inline-block;
      margin-right: 2rem;
    }
    nav a {
      color: white;
      text-decoration: none;
      margin-right: 1rem;
      padding: 0.5rem 1rem;
    }
    nav a:hover {
      background: #555;
    }
    footer {
      background: #f4f4f4;
      padding: 1rem 0;
      margin-top: 2rem;
      text-align: center;
    }
  `]
})
export class AppComponent {
  title = 'ecommerce-frontend';
}
