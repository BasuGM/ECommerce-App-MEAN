import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
  categories = [
    'Electronics',
    'Clothing',
    'Books',
    'Home & Garden',
    'Sports & Outdoors',
    'Toys & Games',
    'Beauty & Personal Care',
    'Automotive',
    'Food & Beverages',
    'Health & Wellness',
    'Office Supplies',
    'Pet Supplies',
    'Other'
  ];

  product: Product = {
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
    imageUrl: ''
  };

  loading = false;
  error = '';
  success = false;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    this.productService.createProduct(this.product).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        setTimeout(() => {
          this.router.navigate(['/products']);
        }, 1500);
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to create product. Please try again.';
        console.error('Error creating product:', err);
      }
    });
  }

  validateForm(): boolean {
    if (!this.product.name || !this.product.description || !this.product.category) {
      this.error = 'Please fill in all required fields.';
      return false;
    }
    if (this.product.price <= 0) {
      this.error = 'Price must be greater than 0.';
      return false;
    }
    if (this.product.stock < 0) {
      this.error = 'Stock cannot be negative.';
      return false;
    }
    return true;
  }

  resetForm() {
    this.product = {
      name: '',
      description: '',
      price: 0,
      category: '',
      stock: 0,
      imageUrl: ''
    };
    this.error = '';
    this.success = false;
  }
}
