import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface IProduct {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number; 
  description: string;
  categoryId: string;
}

@Component({
  selector: 'app-admin-product',
  imports: [CommonModule, RouterLink],
  standalone:true,
  templateUrl: './admin-product.html',
  styleUrl: './admin-product.css',
})
export class AdminProduct implements OnInit{
  http = inject(HttpClient);
  changdt = inject(ChangeDetectorRef);

  products:  IProduct[] = [];

  ngOnInit() {
    this.http.get<IProduct[]>('http://localhost:3000/products').subscribe({
      next: (data) =>{
        this.products = data;
        this.changdt.markForCheck();
      },
      error: (err) =>{
        console.log(err);
        
      }
    });
  }
  handleDelete(id:string) {
    if(confirm('bạn có chắc muốn xóa sản phẩm này không')){
      this.http.delete(`http://localhost:3000/products/${id}`).subscribe({
        next: () =>{
          alert('xóa thành công');
          this.products = this.products.filter(item => item.id !== id);
          this.changdt.markForCheck();
        },
        error: (err) =>{
          console.log(err);
          alert('xóa thất bại');
        }
      });
    }
  }
}
