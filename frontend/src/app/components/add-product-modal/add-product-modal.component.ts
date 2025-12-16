import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-add-product-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-product-modal.component.html',
  styleUrls: ['./add-product-modal.component.css']
})
export class AddProductModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() productAdded = new EventEmitter<void>();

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

  constructor(private productService: ProductService) {}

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
          this.productAdded.emit();
        }, 1000);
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

  closeModal() {
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
}
