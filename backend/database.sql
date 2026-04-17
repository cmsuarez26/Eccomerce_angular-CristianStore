-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 17-04-2026 a las 21:34:21
-- Versión del servidor: 8.0.45
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `cristianstore`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categories`
--

CREATE TABLE `categories` (
  `id` int NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'electronics'),
(2, 'jewelry'),
(3, 'home'),
(4, 'sports'),
(5, 'technology');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `products`
--

CREATE TABLE `products` (
  `id` int NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `description` text,
  `price` decimal(10,2) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `rating_rate` decimal(2,1) DEFAULT NULL,
  `rating_count` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `products`
--

INSERT INTO `products` (`id`, `title`, `description`, `price`, `image`, `category_id`, `rating_rate`, `rating_count`) VALUES
(4, 'Zapatos deportivos', 'Running pro', 90.00, 'https://media.istockphoto.com/id/1688015574/es/foto/zapatilla-blanca-aislada-sobre-fondo-blanco.jpg?s=1024x1024&w=is&k=20&c=QITYvS4Ij2xyyCeVkjEqJnp_yFA1SzQ03uZHBMnw-D8=', 4, 4.3, 75),
(5, 'Smartphone Pro', 'Última generación', 900.00, 'https://image.made-in-china.com/251f0j00AGEUewjsLaWd/made-in-china.jpg', 1, 4.0, 210),
(6, 'Audífonos inalámbricos', 'Cancelación de ruido', 200.00, 'https://www.tecnologiamayorista.com/cdn/shop/files/AirPodstourplus_4.jpg?v=1721930383&width=720', 1, 4.0, 150),
(7, 'Collar de oro', 'Diseño elegante', 300.00, 'https://www.puertasautomaticasfersa.es/wp-content/uploads/2022/08/collar-de-oro-mujer-984bqm-1-510x510.jpg', 2, 4.0, 80),
(8, 'Anillo de plata', 'Minimalista', 120.00, 'https://lcjoyeros.com/wp-content/uploads/2019/02/Joyerias-en-Barranquilla-Anillos-de-Compromiso-178-CPL-1-1-600x600.jpg', 2, 4.0, 60),
(9, 'Pulsera fina', 'Acabado premium', 90.00, 'https://m.media-amazon.com/images/I/61JNBUuxsZL._AC_SX522_.jpg', 2, 4.0, 45),
(10, 'Sofá moderno', '3 puestos', 700.00, 'https://cloudfront.dico.com.mx/media/catalog/product/cache/e5313a059d82e47a0dd0c73b13afb6be/s/a/sala-moderna-sofa-gris-uma_sal54622s1-ai-f-01-jpg.jpg', 3, 4.0, 90),
(11, 'Lámpara LED', 'Bajo consumo', 40.00, 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3, 4.0, 30),
(12, 'Mesa de comedor', 'madera Nórdica Classic', 500.00, 'https://silvinac.com.ar/wp-content/uploads/2024/10/Mesa-comedor-madera-Nordica-Classic-SILVINA-C-2.webp', 3, 4.0, 70),
(13, 'Balón de fútbol', 'Profesional', 35.00, 'https://images.unsplash.com/photo-1660926655155-8b1f8f9079f5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 4.0, 110),
(14, 'Bicicleta MTB', 'Todo terreno', 800.00, 'https://agaval.vtexassets.com/arquivos/ids/1217012-800-800?v=638881977164270000&width=800&height=800&aspect=true', 4, 4.0, 95),
(15, 'Guantes deportivos', 'Alta resistencia', 25.00, 'https://www.echo-latinamerica.com/getattachment/c05abed3-d523-4e71-9404-de652efd7386/v2_ECHO_PersonalProtection_Sport-LandscapeGloves_StaticShot1.jpg', 4, 4.0, 60),
(16, 'Tablet Android', 'Pantalla HD', 300.00, 'https://m.media-amazon.com/images/I/71Mt4JAZQtL.jpg', 5, 4.0, 140),
(17, 'Smartwatch', 'Monitor de salud', 150.00, 'https://exitocol.vtexassets.com/arquivos/ids/24657548/reloj-inteligente-smartwatch-pink-rose-gold-para-mujer-bluetooth.jpg?v=638620963599470000', 5, 4.0, 180),
(18, 'Cámara digital', 'Alta resolución', 600.00, 'https://colombia.bioweb.co/cdn/shop/products/CANO-1263C006_grande.jpg?v=1754678731', 5, 4.0, 75);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `wishlist`
--

CREATE TABLE `wishlist` (
  `id` int NOT NULL,
  `product_id` int NOT NULL,
  `added_at` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `wishlist`
--

INSERT INTO `wishlist` (`id`, `product_id`, `added_at`) VALUES
(2, 5, '2026-04-17 01:28:32');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Indices de la tabla `wishlist`
--
ALTER TABLE `wishlist`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `products`
--
ALTER TABLE `products`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT de la tabla `wishlist`
--
ALTER TABLE `wishlist`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);

--
-- Filtros para la tabla `wishlist`
--
ALTER TABLE `wishlist`
  ADD CONSTRAINT `wishlist_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
