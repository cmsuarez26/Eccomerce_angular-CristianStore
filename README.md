# 🛒 CristianStore - Proyecto Full Stack

Aplicación web de comercio electrónico desarrollada con **Angular 21** y una **API REST propia en PHP + MySQL**, como parte del proceso formativo en desarrollo web fullstack.
El proyecto evolucionó en dos etapas: primero como frontend standalone consumiendo una API pública, y luego integrando un backend propio bajo un modelo cliente-servidor real, reemplazando la fuente de datos externa por una API REST desarrollada desde cero.

## ¿Qué incluye?
- Catálogo de productos con búsqueda, filtrado por categoría y ordenamiento reactivo
- Vista de detalle con calificación por estrellas y lista de favoritos (wishlist)
- API REST con operaciones CRUD completas (GET, POST, PUT, DELETE)
- Base de datos relacional con tres tablas y relaciones mediante claves foráneas
- Manejo de códigos de respuesta HTTP (200, 201, 400, 404, 500)
- Interfaz responsiva construida con Tailwind CSS
---

## 🚀 Tecnologías utilizadas

### Frontend
- Angular
- TypeScript
- Tailwind CSS
- RxJS

### Backend
- PHP
- MySQL
- XAMPP

---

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


## ⚙️ Instalación y ejecución

### 🔹 1. Clonar el repositorio


git clone https://github.com/cmsuarez26/Eccomerce_angular-CristianStore.git

---

### 🔹 2. Configurar Backend (PHP + MySQL)

1. Copiar la carpeta `backend` en:

C:\xampp\htdocs\

2. Renombrar (opcional):

cristianstore-api

3. Iniciar servicios en XAMPP:
- Apache
- MySQL

---

### Paso 3 – Crear la base de datos

1. Abrir phpMyAdmin: [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
2. Crear una base de datos llamada `cristianstore`
3. Seleccionar la base de datos creada
4. Ir a la pestaña **SQL** e importar el archivo `database.sql` ( se encuentra en la carpeta backend o ejecutar su contenido directamente)

### Paso 4 – Verificar la conexión

Abrir `db.php` y confirmar que las credenciales corresponden a tu entorno local:

```php
$conn = new mysqli("localhost", "root", "TU_PASSWORD-SQL", "cristianstore");
```

> Si tu MySQL no tiene contraseña, deja el tercer parámetro como cadena vacía `""`.

### Paso 5 – Verificar que la API responde

Con XAMPP activo, abrir en el navegador:
---


http://localhost/cristianstore-api/products.php

✔ Debe devolver un JSON con productos
### Paso 6 – Ejecutar frontend (Angular)

Ir a la carpeta:

frontend/

Instalar dependencias:

npm install

Ejecutar:

ng serve

Abrir en navegador:

http://localhost:4200
🔗 Endpoints principales
---

## Endpoints disponibles

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/products.php` | Lista todos los productos |
| GET | `/product.php?id={id}` | Obtiene un producto por ID |
| GET | `/categories.php` | Lista todas las categorías |
| GET | `/wishlist.php` | Lista productos en favoritos |
| POST | `/create-product.php` | Crea un nuevo producto |
| POST | `/wishlist.php` | Agrega producto a favoritos |
| PUT | `/update-product.php` | Actualiza un producto |
| DELETE | `/delete-product.php?id={id}` | Elimina un producto |
| DELETE | `/wishlist.php?product_id={id}` | Elimina de favoritos |

---

🧪 Pruebas
```
Las pruebas del API REST fueron realizadas con Postman utilizando los métodos:

GET
POST
PUT
DELETE
🗄️ Base de datos

Tablas principales:

products
categories
wishlist (opcional)

Relación:

Un producto pertenece a una categoría (1:N)
📌 Notas importantes
El backend debe ejecutarse dentro de XAMPP (htdocs)
El archivo database.sql permite recrear la base de datos
El frontend consume la API local en:
http://localhost/cristianstore-api

👩‍💻## Autor
**Cristian Mauricio Suárez**  
Programación Orientada a Sitios Web  
Universidad de Manizales
