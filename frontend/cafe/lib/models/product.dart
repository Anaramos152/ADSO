import 'dart:async';

class Product {
  final String id;
  final String tittle;
  final String description;
  final double price;
  final String imageUrl;

  Product({
    required this.id,
    required this.tittle,
    required this.description,
    required this.price,
    required this.imageUrl,
  });

  factory Product.fromJson(Map<String, dynamic> json){
    return Product(
    id: json['productId'] ?? '',
    tittle: json['Nombre'] ?? 'Sin nombre',
    description: json['Description'] ?? 'Sin descripción',
    price: (json['Precio'] as num?)?.toDouble() ?? 0.0,
    imageUrl: json['Image'] ?? ''
    );
  }
}
