import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Cart, CartItem, OrderRequest } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = '/api/orders';
  private cartSubject = new BehaviorSubject<Cart>({ items: [], total: 0 });
  public cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadCart();
  }

  private loadCart(): void {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartSubject.next(JSON.parse(savedCart));
    }
  }

  private saveCart(cart: Cart): void {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  private calculateTotal(items: CartItem[]): number {
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.items.find(item => item.product.id === product.id);

    let updatedItems: CartItem[];
    if (existingItem) {
      updatedItems = currentCart.items.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedItems = [...currentCart.items, { product, quantity }];
    }

    this.saveCart({
      items: updatedItems,
      total: this.calculateTotal(updatedItems)
    });
  }

  removeFromCart(productId: number): void {
    const currentCart = this.cartSubject.value;
    const updatedItems = currentCart.items.filter(item => item.product.id !== productId);
    
    this.saveCart({
      items: updatedItems,
      total: this.calculateTotal(updatedItems)
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentCart = this.cartSubject.value;
    const updatedItems = currentCart.items.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );

    this.saveCart({
      items: updatedItems,
      total: this.calculateTotal(updatedItems)
    });
  }

  clearCart(): void {
    this.saveCart({ items: [], total: 0 });
  }

  checkout(orderData: OrderRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}`, orderData);
  }
}
