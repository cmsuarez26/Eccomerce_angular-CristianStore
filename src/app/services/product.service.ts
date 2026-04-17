import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = 'http://localhost/cristianstore-api';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products.php`);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/product.php?id=${id}`);
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/categories.php`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products.php?category=${category}`);
  }

  createProduct(product: Partial<Product>): Observable<any> {
    return this.http.post(`${this.apiUrl}/create-product.php`, product);
  }

  updateProduct(product: Partial<Product> & { id: number }): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-product.php`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete-product.php?id=${id}`);
  }
  getWishlist(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/wishlist.php`);
}

addToWishlist(productId: number): Observable<any> {
  return this.http.post(`${this.apiUrl}/wishlist.php`, { product_id: productId });
}

removeFromWishlist(productId: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/wishlist.php?product_id=${productId}`);
}
}