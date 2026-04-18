# CristianStore

Aplicación de comercio electrónico fullstack desarrollada con **Angular 21** y una **API REST propia en PHP + MySQL**, como proyecto académico para la asignatura Programación Orientada a Sitios Web de la Universidad de Manizales. El proyecto está organizado en dos ramas que reflejan su evolución: [`actividad-1`](../../tree/actividad-1) contiene el frontend Angular con catálogo de productos, búsqueda en tiempo real, filtrado por categoría, ordenamiento y vista de detalle con calificación por estrellas, consumiendo FakeStore API como fuente de datos externa; [`actividad-2`](../../tree/actividad-2) reemplaza esa dependencia externa por una API REST propia en PHP con base de datos MySQL relacional, implementando operaciones CRUD completas (GET, POST, PUT, DELETE), códigos de respuesta HTTP, configuración CORS y una funcionalidad de lista de favoritos (wishlist) conectada de extremo a extremo entre el frontend Angular y el backend PHP/MySQL sobre XAMPP. Cada rama contiene su propio `README.md` con instrucciones de configuración, documentación de endpoints y pasos para ejecución local.

## Stack
`Angular 21` · `TypeScript` · `PHP 8` · `MySQL` · `Tailwind CSS` · `RxJS` · `XAMPP`

## Ramas
| Rama | Descripción |
|------|-------------|
| [`actividad-1`](../../tree/actividad-1) | Frontend Angular + FakeStore API |
| [`actividad-2`](../../tree/actividad-2) | Angular + API REST PHP propia + MySQL |

## 🧠 Arquitectura del sistema

Cliente - Servidor:
Angular (Frontend) → PHP (API REST) → MySQL (Base de datos)

## 📁 Estructura del Proyecto

```

cristian-store/
├── frontend/ # Aplicación Angular
├── backend/ #  Archivos PHP de la API REST
│ ├── db.php
│ ├── products.php
│ ├── product.php
│ ├── create-product.php
│ ├── update-product.php
│ ├── delete-product.php
│ ├── categories.php
│ └── database.sql
└── README.md


```



## Autor
**Cristian Mauricio Suárez** · Universidad de Manizales
