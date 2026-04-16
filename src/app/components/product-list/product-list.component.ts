import { Component, OnInit, signal, computed } from '@angular/core';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, TitleCasePipe, ProductCardComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Todos los productos</h1>
        <p class="text-gray-500">{{ filteredProducts().length }} artículos encontrados</p>
      </div>

      <div class="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          [value]="searchQuery()"
          (input)="searchQuery.set($any($event.target).value)"
          placeholder="Buscar productos..."
          class="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <select
          [value]="selectedCategory()"
          (change)="selectedCategory.set($any($event.target).value)"
          class="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Todas las categorías</option>
          <option *ngFor="let cat of categories()" [value]="cat">{{ cat | titlecase }}</option>
        </select>
        <select
          [value]="sortOption()"
          (change)="sortOption.set($any($event.target).value)"
          class="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Ordenar por</option>
          <option value="price-asc">Precio: menor a mayor</option>
          <option value="price-desc">Precio: mayor a menor</option>
          <option value="rating">Mejor valorados</option>
        </select>
      </div>

      <div *ngIf="loading()" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div *ngFor="let n of skeletons" class="bg-white rounded-2xl p-4 shadow-sm animate-pulse">
          <div class="bg-gray-200 rounded-xl h-52 mb-4"></div>
          <div class="bg-gray-200 rounded h-4 w-3/4 mb-2"></div>
          <div class="bg-gray-200 rounded h-4 w-1/2 mb-3"></div>
          <div class="bg-gray-200 rounded h-6 w-1/3"></div>
        </div>
      </div>

      <div *ngIf="error()" class="text-center py-20">
        <div class="text-5xl mb-4">&#128577;</div>
        <p class="text-lg font-semibold text-gray-900 mb-1">Algo salió mal</p>
        <p class="text-gray-500 mb-4">No pudimos cargar los productos. Por favor intenta de nuevo.</p>
        <button
          (click)="loadProducts()"
          class="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-full transition-colors"
        >Reintentar</button>
      </div>

      <div *ngIf="!loading() && !error() && filteredProducts().length === 0" class="text-center py-20">
        <div class="text-5xl mb-4">&#128270;</div>
        <p class="text-lg font-semibold text-gray-900 mb-1">No se encontraron productos</p>
        <p class="text-gray-500">Intenta ajustar tu búsqueda o filtros.</p>
      </div>

      <div *ngIf="!loading() && !error() && filteredProducts().length > 0"
           class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <app-product-card *ngFor="let product of filteredProducts()" [product]="product" />
      </div>
    </div>
  `,
})
export class ProductListComponent implements OnInit {
  private allProducts = signal<Product[]>([]);
  categories = signal<string[]>([]);
  loading = signal(true);
  error = signal(false);
  skeletons = Array(8).fill(0);

  searchQuery = signal('');
  selectedCategory = signal('');
  sortOption = signal('');

  filteredProducts = computed(() => {
    let products = this.allProducts();
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();
    const sort = this.sortOption();

    if (category) {
      products = products.filter((p) => p.category === category);
    }

    if (query) {
      products = products.filter(
        (p) => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
      );
    }

    if (sort === 'price-asc') {
      products = [...products].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      products = [...products].sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      products = [...products].sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return products;
  });

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(false);
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.allProducts.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (cats) => this.categories.set(cats),
      error: () => {},
    });
  }
}