import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/product.dart';
import 'api_config.dart';

class ProductService {
  static Future<List<Product>> getProductos() async {
    final response = await http.get(
      Uri.parse('${ApiConfig.baseUrl}/productos'),
      headers: {
        'Content-Type': 'application/json',
      },
    );

    print("Código: ${response.statusCode}");
    print("Respuesta:");
    print(response.body);

    if (response.statusCode == 200) {
      final List<dynamic> body = jsonDecode(response.body);
      return body.map((e) => Product.fromJson(e)).toList();
    } else {
      throw Exception("Error ${response.statusCode}");
    }
  }

  static Future<Product> crearProducto({
    required String title,
    required String descripcion,
    required double precio,
    required String imagen,
  }) async {
    final response = await http.post(
      Uri.parse('${ApiConfig.baseUrl}/productos'),
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode({
        "Nombre": title,
        "Descripcion": descripcion,
        "Precio": precio,
        "Imagen": imagen,
      }),
    );

    if (response.statusCode == 200 || response.statusCode == 201) {
      return Product.fromJson(jsonDecode(response.body));
    }

    throw Exception(response.body);
  }

  static Future<void> eliminarProducto(String id) async {
    final response = await http.delete(
      Uri.parse('${ApiConfig.baseUrl}/productos/$id'),
    );

    if (response.statusCode != 200 &&
        response.statusCode != 204) {
      throw Exception(response.body);
    }
  }
}