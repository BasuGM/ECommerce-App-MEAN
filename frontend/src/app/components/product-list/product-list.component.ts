import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Our Products</h2>
      <div class="products-grid" *ngIf="products.length > 0">
        <div class="product-card" *ngFor="let product of products">
          <div class="product-image">
            <img [src]="product.imageUrl || 'assets/placeholder.png'" [alt]="product.name">
          </div>
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <p class="description">{{ product.description }}</p>
            <p class="category">Category: {{ product.category }}</p>
            <div class="product-footer">
              <span class="price">\${{ product.price }}</span>
              <span class="stock" [class.out-of-stock]="product.stock === 0">
                {{ product.stock > 0 ? 'In Stock: ' + product.stock : 'Out of Stock' }}
              </span>
            </div>
            <button class="btn" [disabled]="product.stock === 0">Add to Cart</button>
          </div>
        </div>
      </div>
      <div class="no-products" *ngIf="products.length === 0 && !loading">
        <p>No products available. Please add products from the backend.</p>
      </div>
      <div class="loading" *ngIf="loading">
        <p>Loading products...</p>
      </div>
      <div class="error" *ngIf="error">
        <p>{{ error }}</p>
      </div>
    </div>
  `,
  styles: [`
    h2 {
      margin-bottom: 2rem;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }
    .product-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      overflow: hidden;
      transition: box-shadow 0.3s;
    }
    .product-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .product-image {
      height: 200px;
      background: #f5f5f5;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .product-image img {
      max-width: 100%;
      max-height: 100%;
    }
    .product-info {
      padding: 1rem;
    }
    .product-info h3 {
      margin-bottom: 0.5rem;
    }
    .description {
      color: #666;
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
    }
    .category {
      font-size: 0.85rem;
      color: #888;
      margin-bottom: 1rem;
    }
    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    .price {
      font-size: 1.5rem;
      font-weight: bold;
      color: #28a745;
    }
    .stock {
      font-size: 0.85rem;
      color: #28a745;
    }
    .stock.out-of-stock {
      color: #dc3545;
    }
    .btn {
      width: 100%;
      padding: 0.75rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
    }
    .btn:hover:not(:disabled) {
      background: #0056b3;
    }
    .btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .no-products, .loading, .error {
      text-align: center;
      padding: 3rem;
      color: #666;
    }
    .error {
      color: #dc3545;
    }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error loading products. Make sure the backend server is running.';
        this.loading = false;
        console.error('Error loading products:', err);
      }
    });
  }
}
