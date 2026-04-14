import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICategory } from '../interfaces/category';

@Injectable({
  providedIn: 'root',
})
export class Category {
  http = inject(HttpClient);

  API = 'http://localhost:3000/categories';

  getAll() {
    return this.http.get<ICategory[]>(this.API);
  }

  getById(id: string) {
    return this.http.get<ICategory>(`${this.API}/${id}`);
  }

  create(data: Partial<ICategory>) {
    return this.http.post(this.API, data);
  }

  update(id: string, data: Partial<ICategory>) {
    return this.http.put(`${this.API}/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`${this.API}/${id}`);
  }
}
