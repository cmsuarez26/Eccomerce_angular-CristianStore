import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf, DecimalPipe, TitleCasePipe, NgFor } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [NgIf, NgFor, RouterLink, DecimalPipe, TitleCasePipe],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      <a routerLink="/products"
        class="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Volver a productos
      </a>

      <div *ngIf="loading()" class="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
        <div class="bg-gray-200 rounded-2xl h-96"></div>
        <div class="space-y-4">
          <div class="bg-gray-200 rounded h-5 w-1/4"></div>
          <div class="bg-gray-200 rounded h-8 w-3/4"></div>
          <div class="bg-gray-200 rounded h-8 w-3/4"></div>
          <div class="bg-gray-200 rounded h-10 w-1/3"></div>
          <div class="bg-gray-200 rounded h-4 w-full"></div>
          <div class="bg-gray-200 rounded h-4 w-full"></div>
          <div class="bg-gray-200 rounded h-4 w-3/4"></div>
          <div class="bg-gray-200 rounded-full h-12 w-40 mt-4"></div>
        </div>
      </div>

      <div *ngIf="error()" class="text-center py-20">
        <div class="text-5xl mb-4">&#128577;</div>
        <p class="text-lg font-semibold text-gray-900 mb-1">Producto no encontrado</p>
        <p class="text-gray-500 mb-4">No pudimos cargar este producto.</p>
        <button
          (click)="loadProduct()"
          class="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-full transition-colors"
        >Reintentar</button>
      </div>

      <div *ngIf="!loading() && !error() && product()" class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div class="bg-white rounded-2xl shadow-sm p-10 flex items-center justify-center min-h-80">
          <img
            [src]="product()!.image"
            [alt]="product()!.title"
            class="max-h-80 max-w-full object-contain"
          />
        </div>

        <div class="flex flex-col">
          <span class="text-xs text-blue-600 font-semibold uppercase tracking-widest mb-3">
            {{ product()!.category | titlecase }}
          </span>

          <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-4">
            {{ product()!.title }}
          </h1>

          <div class="flex items-center gap-3 mb-6">
            <div class="flex items-center gap-1">
              <ng-container *ngFor="let star of getStars(product()!.rating.rate)">
                <span [class]="star ? 'text-yellow-400' : 'text-gray-200'" class="text-lg">&#9733;</span>
              </ng-container>
            </div>
            <span class="text-sm text-gray-500">{{ product()!.rating.rate }} / 5</span>
            <span class="text-sm text-gray-400">({{ product()!.rating.count }} reseñas)</span>
          </div>

          <div class="text-4xl font-bold text-gray-900 mb-6">
            \${{ product()!.price | number: '1.2-2' }}
          </div>

          <p class="text-gray-600 leading-relaxed mb-8">{{ product()!.description }}</p>

          <!-- Mensaje de feedback -->
          <div *ngIf="wishlistMessage()" class="mb-4 px-4 py-2 rounded-xl text-sm font-medium"
            [class]="wishlistSuccess()
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-red-50 text-red-700 border border-red-200'">
            {{ wishlistMessage() }}
          </div>

          <div class="flex flex-col sm:flex-row gap-3 mt-auto">
            <button
              class="flex-1 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200"
            >
              Agregar al carrito
            </button>
            <button
              (click)="toggleWishlist()"
              [disabled]="wishlistLoading()"
              class="flex-1 font-semibold py-3 px-6 rounded-full border transition-colors duration-200"
              [class]="inWishlist()
                ? 'bg-pink-50 hover:bg-pink-100 text-pink-600 border-pink-300'
                : 'bg-white hover:bg-gray-50 text-gray-900 border-gray-200'"
            >
              {{ wishlistLoading() ? 'Procesando...' : inWishlist() ? '♥ En favoritos' : '♡ Guardar en favoritos' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProductDetailComponent implements OnInit {
  product = signal<Product | null>(null);
  loading = signal(true);
  error = signal(false);

  inWishlist = signal(false);
  wishlistLoading = signal(false);
  wishlistMessage = signal('');
  wishlistSuccess = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/products']);
      return;
    }
    this.loading.set(true);
    this.error.set(false);
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
        this.checkWishlist(product.id);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  checkWishlist(productId: number): void {
    this.productService.getWishlist().subscribe({
      next: (items) => {
        const exists = items.some(item => item.product.id === productId);
        this.inWishlist.set(exists);
      },
      error: () => {}
    });
  }

  toggleWishlist(): void {
    const product = this.product();
    if (!product) return;

    this.wishlistLoading.set(true);
    this.wishlistMessage.set('');

    if (this.inWishlist()) {
      this.productService.removeFromWishlist(product.id).subscribe({
        next: () => {
          this.inWishlist.set(false);
          this.wishlistSuccess.set(true);
          this.wishlistMessage.set('Eliminado de favoritos.');
          this.wishlistLoading.set(false);
          setTimeout(() => this.wishlistMessage.set(''), 3000);
        },
        error: () => {
          this.wishlistSuccess.set(false);
          this.wishlistMessage.set('Error al eliminar de favoritos.');
          this.wishlistLoading.set(false);
          setTimeout(() => this.wishlistMessage.set(''), 3000);
        }
      });
    } else {
      this.productService.addToWishlist(product.id).subscribe({
        next: () => {
          this.inWishlist.set(true);
          this.wishlistSuccess.set(true);
          this.wishlistMessage.set('¡Agregado a favoritos!');
          this.wishlistLoading.set(false);
          setTimeout(() => this.wishlistMessage.set(''), 3000);
        },
        error: () => {
          this.wishlistSuccess.set(false);
          this.wishlistMessage.set('Este producto ya está en favoritos.');
          this.wishlistLoading.set(false);
          setTimeout(() => this.wishlistMessage.set(''), 3000);
        }
      });
    }
  }

  getStars(rate: number): boolean[] {
    return Array(5)
      .fill(false)
      .map((_, i) => i < Math.round(rate));
  }
}