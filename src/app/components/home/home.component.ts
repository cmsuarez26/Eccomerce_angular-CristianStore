import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgFor, NgIf, ProductCardComponent],
  template: `
   <section class="relative text-white">
  <div
    class="absolute inset-0 bg-cover bg-center bg-no-repeat"
    style="background-image: url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=870&auto=format&fit=crop')"
  ></div>
  <div class="absolute inset-0 bg-black/60"></div>

  <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
    <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
      Descubre productos<br />
      <span class="text-blue-400">que te encantarán</span>
    </h1>
    <p class="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
      Explora nuestra colección de productos de alta calidad a precios competitivos.
    </p>
    <a
      routerLink="/products"
      class="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200 text-lg shadow-lg"
    >
      Comprar ahora
    </a>
  </div>
</section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
        <div class="bg-white rounded-2xl p-6 shadow-sm text-center">
          <div class="text-3xl mb-3">&#128666;</div>
          <h3 class="font-semibold text-gray-900 mb-1">Envío gratis</h3>
          <p class="text-sm text-gray-500">En pedidos mayores a $50</p>
        </div>
        <div class="bg-white rounded-2xl p-6 shadow-sm text-center">
          <div class="text-3xl mb-3">&#128274;</div>
          <h3 class="font-semibold text-gray-900 mb-1">Pago seguro</h3>
          <p class="text-sm text-gray-500">Transacciones 100% protegidas</p>
        </div>
        <div class="bg-white rounded-2xl p-6 shadow-sm text-center">
          <div class="text-3xl mb-3">&#128260;</div>
          <h3 class="font-semibold text-gray-900 mb-1">Devoluciones fáciles</h3>
          <p class="text-sm text-gray-500">Política de devolución de 30 días</p>
        </div>
      </div>

      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-bold text-gray-900">Productos destacados</h2>
        <a routerLink="/products" class="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
          Ver todos &rarr;
        </a>
      </div>

      <div *ngIf="loading()" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let n of skeletons" class="bg-white rounded-2xl p-4 shadow-sm animate-pulse">
          <div class="bg-gray-200 rounded-xl h-48 mb-4"></div>
          <div class="bg-gray-200 rounded h-4 w-3/4 mb-2"></div>
          <div class="bg-gray-200 rounded h-4 w-1/2"></div>
        </div>
      </div>

      <div *ngIf="error()" class="text-center py-10 text-red-500">
        <p class="text-lg font-medium">Error al cargar los productos.</p>
        <button (click)="loadFeatured()" class="mt-3 text-sm text-blue-600 hover:underline">Intentar de nuevo</button>
      </div>

      <div *ngIf="!loading() && !error()" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <app-product-card *ngFor="let product of featured()" [product]="product" />
      </div>
    </section>
  `,
})
export class HomeComponent implements OnInit {
  featured = signal<Product[]>([]);
  loading = signal(true);
  error = signal(false);
  skeletons = Array(4).fill(0);

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeatured();
  }

  loadFeatured(): void {
    this.loading.set(true);
    this.error.set(false);
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.featured.set(products.slice(0, 4));
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}