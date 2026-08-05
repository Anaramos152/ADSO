import 'dart:io';

class ApiConfig {
  static String get baseUrl {
    if (Platform.isAndroid) {
      // Emulador de Android
      return 'http://10.0.2.2:3000/api';
    } else if (Platform.isIOS) {
      // Simulador de iOS
      return 'http://localhost:3000/api';
    }

    // Web, Windows, macOS, Linux
    return 'http://localhost:3000/api';
  }
}