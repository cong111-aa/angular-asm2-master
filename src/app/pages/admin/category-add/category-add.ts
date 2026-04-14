import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Category } from '../../../services/category';

@Component({
  selector: 'app-category-add',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './category-add.html',
  styleUrl: './category-add.css',
})
export class CategoryAdd {
  categoryForm = new FormGroup({
    name: new FormControl('', Validators.required)
  });
  categoryService = inject(Category);
  router = inject(Router);

  handleSubmit() {
    if(this.categoryForm.valid){
      const dataForm = {
        name: this.categoryForm.value.name || ''
      };

      this.categoryService.create(dataForm).subscribe({
        next: ()=>{
          alert('thêm danh mục thành công');
          this.router.navigate(['/admin/categories']);
        },
        error: (err)=>{
          console.log(err);
          alert('có lỗi xảy ra');
        }
      });
    } else{
      alert('vui lòng nhập tên danh mục')
    }
  }
}
