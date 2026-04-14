import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    http = inject(HttpClient);

    API = 'http://localhost:3000/products';

    // 👉 lấy tất cả sản phẩm
    getAll(keyword: string = '') {
        let params = new HttpParams();

        if (keyword.trim()) {
            params = params.set('q', keyword.trim());
        }

        return this.http.get<any[]>(this.API, { params });
    }

    // 👉 lấy 1 sản phẩm theo id
    getById(id: any) {
        return this.http.get<any>(`${this.API}/${id}`);
    }

    // 👉 thêm sản phẩm
    create(data: any) {
        return this.http.post(this.API, data);
    }

    // 👉 cập nhật
    update(id: string | number, data: any) {
        return this.http.put(`${this.API}/${id}`, data);
    }

    // 👉 xoá
    delete(id: string | number) {
        return this.http.delete(`${this.API}/${id}`);
    }

}
