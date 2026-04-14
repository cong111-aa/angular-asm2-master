import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ICategory } from '../../../interfaces/category';
import { Category } from '../../../services/category';

@Component({
  selector: 'app-admin-category',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './admin-category.html',
  styleUrl: './admin-category.css',
})
export class AdminCategory implements OnInit{
     categoryService = inject(Category);
     changdt = inject(ChangeDetectorRef);

     categories: ICategory[] = [];

     ngOnInit() {
       this.categoryService.getAll().subscribe({
        next: (data) => {
          this.categories = data;
          this.changdt.markForCheck();
        },
        error: (err)=>{
          console.log(err);
        }
       });
     }
     handleDelete(id: string){
      if(confirm('bạn có chắc muốn xóa danh mục này không')){
        this.categoryService.delete(id).subscribe({
          next: () =>{
            alert('xóa thành công');
            this.categories = this.categories.filter(item => item.id !== id);
            this.changdt.markForCheck();
          },
          error: (err) =>{
            console.log(err);
            alert('xóa thất bại')
          }
        });
      }
     }
}
