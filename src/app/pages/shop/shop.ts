import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, ProductCard, RouterLink],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class Shop implements OnInit {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cdr = inject(ChangeDetectorRef);

  shopProducts: any[] = [];
  keyword = '';
  categoryId = '';
  errorMessage = '';

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.categoryId = params.get('id') || '';

      this.route.queryParamMap.subscribe((queryParams) => {
        this.keyword = queryParams.get('keyword') || '';
        this.loadProducts();
      });
    });
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (data: any[]) => {
        let products = data;

        if (this.categoryId) {
          products = products.filter((product) => `${product.categoryId}` === this.categoryId);
        }

        if (this.keyword.trim()) {
          const keyword = this.normalizeText(this.keyword);

          this.shopProducts = products.filter((product) => {
            const content = this.normalizeText(
              `${product.name || ''} ${product.description || ''} ${product.image || ''}`
            );

            return content.includes(keyword);
          });
        } else {
          this.shopProducts = products;
        }

        this.errorMessage = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.shopProducts = [];
        this.errorMessage = 'Khong tai duoc danh sach san pham';
        this.cdr.detectChanges();
      }
    });
  }

  normalizeText(value: string) {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }
}
