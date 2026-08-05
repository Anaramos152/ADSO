import 'dart:async';

class Product {
  final String id;
  final String title;
  final String description;
  final double price;
  final String imageUrl;

  Product({
    required this.id,
    required this.title,
    required this.description,
    required this.price,
    required this.imageUrl,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['productId']?.toString() ?? '',
      title: json['Nombre']?.toString() ?? 'Sin nombre',
      description: json['Descripcion']?.toString() ?? 'Sin descripción',
      price: (json['Precio'] as num?)?.toDouble() ?? 0.0,
      imageUrl: json['Imagen']?.toString() ?? '',
    );
  }
}