import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../../components/product-card/product-card';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, ProductCard, RouterLink],
  templateUrl: './product-detail.html'
})
export class ProductDetailComponent implements OnInit {

  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cartService = inject(CartService);
  cdr = inject(ChangeDetectorRef);


  product: any;
  quantity = 1; // san pham chinh

  relatedProducts: any[] = []; // co the lam sau
  errorMessage = '';
  successMessage = '';

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (id) {
        this.quantity = 1;
        this.errorMessage = '';
        this.successMessage = '';

        this.productService.getById(id).subscribe({
          next: (data) => {
            this.product = data;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.log(err);
            this.errorMessage = 'Khong tai duoc chi tiet san pham';
            this.product = null;
            this.cdr.detectChanges();
          }
        });

        this.productService.getAll().subscribe({
          next: (data: any[]) => {
            this.relatedProducts = data
              .filter((item) => item.id != id)
              .slice(0, 4);
            this.cdr.detectChanges();
          },
          error: (err) => console.log(err)
        });
      }
    });
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  increaseQuantity() {
    this.quantity++;
  }

  addToCart() {
    if (!this.product) {
      return;
    }

    this.cartService.addToCart({
      id: `${this.product.id}`,
      name: this.product.name,
      image: this.product.image,
      price: this.product.price,
      quantity: this.quantity
    });

    this.successMessage = 'Da them san pham vao gio hang';
    this.cdr.detectChanges();
  }
}
