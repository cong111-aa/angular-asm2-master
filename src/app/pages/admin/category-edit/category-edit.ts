import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from '../../../services/category';

@Component({
  selector: 'app-category-edit',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './category-edit.html',
  styleUrl: './category-edit.css',
})
export class CategoryEdit implements OnInit{
   categoryForm = new FormGroup({
    name: new FormControl('', Validators.required)
   });
   categoryService = inject(Category);
   router = inject(Router);
   route = inject(ActivatedRoute);

   categoryId: string = '';
   ngOnInit() {
    this.categoryId = this.route.snapshot.params['id'];
    this.categoryService.getById(this.categoryId).subscribe({
      next: (data: any) =>{
        this.categoryForm.patchValue({
          name: data.name
        });
      },
      error: (err) => console.log(err)
    });
   }
   handleSubmit() {
    if(this.categoryForm.valid){
      const dataForm = {
        name: this.categoryForm.value.name || ''
      };

      this.categoryService.update(this.categoryId, dataForm).subscribe({
        next: () =>{
          alert('cập nhật thành công');
          this.router.navigate(['/admin/categories']);
        },
        error: (err) =>{
          console.log(err);
          alert('có lỗi xảy ra');
        }
      })
    }
   }
}
