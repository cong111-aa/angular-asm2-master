import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ICartItem } from '../interfaces/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'cart_items';
  private cartItemsSubject = new BehaviorSubject<ICartItem[]>(this.getCartFromStorage());

  cartItems$ = this.cartItemsSubject.asObservable();

  private getCartFromStorage() {
    const data = localStorage.getItem(this.storageKey);

    return data ? JSON.parse(data) as ICartItem[] : [];
  }

  private saveCart(items: ICartItem[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
    this.cartItemsSubject.next(items);
  }

  getItems() {
    return this.cartItemsSubject.value;
  }

  addToCart(item: ICartItem) {
    const items = [...this.getItems()];
    const index = items.findIndex((cartItem) => cartItem.id === item.id);

    if (index > -1) {
      items[index].quantity += item.quantity;
    } else {
      items.push(item);
    }

    this.saveCart(items);
  }

  updateQuantity(id: string, quantity: number) {
    const items = this.getItems().map((item) =>
      item.id === id ? { ...item, quantity } : item
    ).filter((item) => item.quantity > 0);

    this.saveCart(items);
  }

  removeItem(id: string) {
    const items = this.getItems().filter((item) => item.id !== id);
    this.saveCart(items);
  }

  getTotalItems() {
    return this.getItems().reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotal() {
    return this.getItems().reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}
