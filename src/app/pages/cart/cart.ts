import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICartItem } from '../../interfaces/cart-item';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartService = inject(CartService);
  cdr = inject(ChangeDetectorRef);

  cartItems: ICartItem[] = [];
  deliveryFee = 15;

  ngOnInit() {
    this.cartService.cartItems$.subscribe((items) => {
      this.cartItems = items;
      this.cdr.detectChanges();
    });
  }

  decreaseQuantity(item: ICartItem) {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.id, item.quantity - 1);
    }
  }

  increaseQuantity(item: ICartItem) {
    this.cartService.updateQuantity(item.id, item.quantity + 1);
  }

  removeItem(id: string) {
    this.cartService.removeItem(id);
  }

  getSubtotal() {
    return this.cartService.getSubtotal();
  }

  getTotal() {
    if (this.cartItems.length === 0) {
      return 0;
    }

    return this.getSubtotal() + this.deliveryFee;
  }
}
