import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <div class="hero">
        <h2>Welcome to Our E-commerce Store</h2>
        <p>Discover amazing products at great prices</p>
        <a routerLink="/products" class="btn">Shop Now</a>
      </div>
      <div class="features">
        <div class="feature">
          <h3>Quality Products</h3>
          <p>We offer only the best quality items</p>
        </div>
        <div class="feature">
          <h3>Fast Delivery</h3>
          <p>Quick and reliable shipping</p>
        </div>
        <div class="feature">
          <h3>Great Support</h3>
          <p>24/7 customer service</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero {
      text-align: center;
      padding: 3rem 0;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 2rem;
    }
    .hero h2 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }
    .btn {
      display: inline-block;
      padding: 0.75rem 2rem;
      background: #007bff;
      color: white;
      text-decoration: none;
      border-radius: 4px;
      margin-top: 1rem;
    }
    .btn:hover {
      background: #0056b3;
    }
    .features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }
    .feature {
      padding: 1.5rem;
      text-align: center;
      border: 1px solid #ddd;
      border-radius: 8px;
    }
    .feature h3 {
      margin-bottom: 0.5rem;
    }
  `]
})
export class HomeComponent {}
