import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
@Input() id: string | number = '';
@Input() image: string = '';
@Input() name: string = '';
@Input() rating: number = 0;
@Input() price: number = 0;
@Input() originalPrice?: number;
@Input() discount?: number;
}
