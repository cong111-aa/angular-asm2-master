import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Shop } from './pages/shop/shop';
import { ProductDetailComponent } from './pages/product-detail/product-detail';
import { Cart } from './pages/cart/cart';
import { AdminCategory } from './pages/admin/admin-category/admin-category';
import { CategoryAdd } from './pages/admin/category-add/category-add';
import { CategoryEdit } from './pages/admin/category-edit/category-edit';
import { AdminProduct } from './pages/admin/admin-product/admin-product';
import { ProductAdd } from './pages/admin/product-add/product-add';
import { ProductEdit } from './pages/admin/product-edit/product-edit';

export const routes: Routes = [
  { path: '', component: Home, title: 'Trang chủ - SHOP.CO' },
  { path: 'shop', component: Shop, title: 'Cửa hàng - SHOP.CO' },
  { path: 'shop/category/:id', component: Shop, title: 'Danh muc san pham - SHOP.CO' },
  { path: 'shop/casual', component: Shop },
  { path: 'product/:id', component: ProductDetailComponent, title: 'Chi tiết sản phẩm' },
  { path: 'cart', component: Cart, title: 'Giỏ hàng' },
  { path: 'admin/categories', component: AdminCategory },
  { path: 'admin/categories/add', component: CategoryAdd },
  { path: 'admin/categories/edit/:id', component: CategoryEdit },
  { path: 'admin/products', component: AdminProduct },
  { path: 'admin/products/add', component: ProductAdd },
  { path: 'admin/products/edit/:id', component: ProductEdit },
  { path: '**', redirectTo: '' }
];
