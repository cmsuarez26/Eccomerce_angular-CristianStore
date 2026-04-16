import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  template: `
    <a
      [routerLink]="['/products', product.id]"
      class="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col border border-gray-200"
    >
      <div class="bg-gray-50 p-6 flex items-center justify-center h-56">
        <img
          [src]="product.image"
          [alt]="product.title"
          class="h-40 w-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div class="p-4 flex flex-col flex-1">
        <span class="text-xs text-blue-600 font-medium uppercase tracking-wide mb-1">{{ product.category }}</span>
        <h3 class="text-sm font-semibold text-gray-900 leading-snug line-clamp-2 flex-1 mb-3">{{ product.title }}</h3>
        <div class="flex items-center justify-between mt-auto">
          <span class="text-lg font-bold text-gray-900">\${{ product.price | number: '1.2-2' }}</span>
          <div class="flex items-center gap-1 text-xs text-gray-500">
            <span class="text-yellow-400">&#9733;</span>
            <span>{{ product.rating.rate }}</span>
            <span class="text-gray-400">({{ product.rating.count }})</span>
          </div>
        </div>
      </div>
    </a>
  `,
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
}
