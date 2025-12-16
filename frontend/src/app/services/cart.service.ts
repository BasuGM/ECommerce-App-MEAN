import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>(this.loadCartFromStorage());
  public cartItems$ = this.cartItems.asObservable();

  constructor() { }

  private loadCartFromStorage(): CartItem[] {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  }

  private saveCartToStorage(items: CartItem[]): void {
    localStorage.setItem('cart', JSON.stringify(items));
  }

  getCart(): CartItem[] {
    return this.cartItems.value;
  }

  addToCart(product: any): void {
    const currentCart = this.getCart();
    const existingItem = currentCart.find(item => item.productId === product._id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: 1,
        imageUrl: product.imageUrl
      });
    }

    this.cartItems.next(currentCart);
    this.saveCartToStorage(currentCart);
  }

  updateQuantity(productId: string, quantity: number): void {
    const currentCart = this.getCart();
    const item = currentCart.find(item => item.productId === productId);

    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.cartItems.next(currentCart);
        this.saveCartToStorage(currentCart);
      }
    }
  }

  removeFromCart(productId: string): void {
    const currentCart = this.getCart();
    const updatedCart = currentCart.filter(item => item.productId !== productId);
    this.cartItems.next(updatedCart);
    this.saveCartToStorage(updatedCart);
  }

  clearCart(): void {
    this.cartItems.next([]);
    localStorage.removeItem('cart');
  }

  getCartTotal(): number {
    return this.getCart().reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartItemCount(): number {
    return this.getCart().reduce((count, item) => count + item.quantity, 0);
  }
}
