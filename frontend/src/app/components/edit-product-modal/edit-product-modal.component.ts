import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-edit-product-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-product-modal.component.html',
  styleUrls: ['./edit-product-modal.component.css']
})
export class EditProductModalComponent implements OnInit {
  @Input() product!: Product;
  @Output() close = new EventEmitter<void>();
  @Output() productUpdated = new EventEmitter<void>();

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

  editProduct: Product = {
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

  ngOnInit() {
    this.editProduct = { ...this.product };
  }

  onSubmit() {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    this.productService.updateProduct(this.product._id!, this.editProduct).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        setTimeout(() => {
          this.productUpdated.emit();
        }, 1000);
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to update product. Please try again.';
        console.error('Error updating product:', err);
      }
    });
  }

  validateForm(): boolean {
    if (!this.editProduct.name || !this.editProduct.description || !this.editProduct.category) {
      this.error = 'Please fill in all required fields.';
      return false;
    }
    if (this.editProduct.price <= 0) {
      this.error = 'Price must be greater than 0.';
      return false;
    }
    if (this.editProduct.stock < 0) {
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
