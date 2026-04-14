import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICategory } from '../../interfaces/category';
import { ProductCard } from '../../components/product-card/product-card';
import { Category } from '../../services/category';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  productService = inject(ProductService);
  categoryService = inject(Category);
  cdr = inject(ChangeDetectorRef);

  newArrivals: any[] = [];
  topSelling: any[] = [];
  categories: ICategory[] = [];
  errorMessage = '';

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (data: ICategory[]) => {
        this.categories = data.slice(0, 4);
        this.cdr.detectChanges();
      },
      error: (err) => console.log(err)
    });

    this.productService.getAll().subscribe({
      next: (data: any[]) => {
        console.log('DATA = ', data);
        // 👉 sản phẩm mới (4 cái đầu)
        this.newArrivals = data.slice(0, 4);

        // 👉 bán chạy (giá cao -> thấp)
        this.topSelling = [...data]
          .sort((a, b) => b.price - a.price)
          .slice(0, 4);

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.errorMessage = 'Khong tai duoc danh sach san pham';
        this.cdr.detectChanges();
      }
    });
  }
}
