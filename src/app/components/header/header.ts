import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule, AsyncPipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  keyword = '';
  cartService: CartService;
  totalItems$;

  constructor(private router: Router, cartService: CartService) {
    this.cartService = cartService;
    this.totalItems$ = this.cartService.cartItems$.pipe(
      map((items) => items.reduce((total, item) => total + item.quantity, 0))
    );
  }

  searchProduct() {
    this.router.navigate(['/shop'], {
      queryParams: {
        keyword: this.keyword.trim() || null
      }
    });
  }
}
