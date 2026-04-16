import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-gray-900 text-gray-400 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">

          <div>
            <div class="flex items-center gap-2 mb-3">
              <span class="text-2xl">&#128722;</span>
              <span class="text-white font-bold text-lg">CristianStore</span>
            </div>
            <p class="text-sm leading-relaxed">
              Tu tienda en línea de confianza. Productos de calidad a los mejores precios.
            </p>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-3">Navegación</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/" class="hover:text-white transition-colors">Inicio</a></li>
              <li><a routerLink="/products" class="hover:text-white transition-colors">Productos</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-white font-semibold mb-3">Información</h4>
            <ul class="space-y-2 text-sm">
              <li>Envío gratis en pedidos mayores a $50</li>
              <li>Devoluciones hasta 30 días</li>
              <li>Pago 100% seguro</li>
            </ul>
          </div>

        </div>

        <div class="border-t border-gray-800 pt-6 text-center text-xs">
          <p>&copy; {{ currentYear }} CristianStore. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}