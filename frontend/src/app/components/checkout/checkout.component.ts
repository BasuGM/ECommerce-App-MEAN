import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../../services/cart.service';
import { OrderService, CreateOrderRequest } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;
  submitting = false;
  error = '';

  shippingAddress = {
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  };

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    this.cartItems = this.cartService.getCart();
    this.total = this.cartService.getCartTotal();

    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  placeOrder(): void {
    if (!this.validateAddress()) {
      this.error = 'Please fill in all address fields';
      return;
    }

    this.submitting = true;
    this.error = '';

    const orderData: CreateOrderRequest = {
      items: this.cartItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      })),
      shippingAddress: this.shippingAddress
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (order: any) => {
        this.cartService.clearCart();
        alert('Order placed successfully!');
        this.router.navigate(['/my-orders']);
      },
      error: (err: any) => {
        this.error = err.error?.message || 'Error placing order. Please try again.';
        this.submitting = false;
        console.error('Error placing order:', err);
      }
    });
  }

  validateAddress(): boolean {
    return !!(
      this.shippingAddress.street &&
      this.shippingAddress.city &&
      this.shippingAddress.state &&
      this.shippingAddress.zipCode &&
      this.shippingAddress.country
    );
  }
}
