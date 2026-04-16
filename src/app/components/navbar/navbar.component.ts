import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass],
  template: `
    <nav class="bg-white shadow-sm sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <a routerLink="/" class="flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
            <span class="text-2xl">&#128722;</span>
            <span>CristianStore</span>
          </a>

          <div class="hidden md:flex items-center gap-6">
            <a
              routerLink="/"
              routerLinkActive="text-blue-600 font-semibold"
              [routerLinkActiveOptions]="{ exact: true }"
              class="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
            >Home</a>
            <a
              routerLink="/products"
              routerLinkActive="text-blue-600 font-semibold"
              class="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
            >Productos</a>
          </div>

          <button
            class="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            (click)="menuOpen.set(!menuOpen())"
            aria-label="Toggle menu"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                [attr.d]="menuOpen() ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
          </button>
        </div>

        <div
          [ngClass]="menuOpen() ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'"
          class="md:hidden overflow-hidden transition-all duration-300 ease-in-out"
        >
          <div class="pb-3 flex flex-col gap-1">
            <a
              routerLink="/"
              routerLinkActive="text-blue-600 bg-blue-50 font-semibold"
              [routerLinkActiveOptions]="{ exact: true }"
              class="px-3 py-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors text-sm font-medium"
              (click)="menuOpen.set(false)"
            >Home</a>
            <a
              routerLink="/products"
              routerLinkActive="text-blue-600 bg-blue-50 font-semibold"
              class="px-3 py-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors text-sm font-medium"
              (click)="menuOpen.set(false)"
            >Productos</a>
          </div>
        </div>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  menuOpen = signal(false);
}
