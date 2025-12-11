// Enumeración de géneros de cine
enum GeneroCine {
  Accion = "Acción",
  Comedia = "Comedia",
  Drama = "Drama",
  Terror = "Terror",
  CienciaFiccion = "Ciencia Ficción",
  Documental = "Documental",
  Suspenso = "Suspenso",
}

// Enumeración de países productores
enum PaisCine {
  USA = "Estados Unidos",
  Venezuela = "Venezuela",
  Francia = "Francia",
  Mexico = "México",
  Corea = "Corea del Sur",
  Colombia = "Colombia",
  España = "España",
  Brasil = "Brasil",
}

// Mostrar géneros
console.log("=== GÉNEROS DE CINE ===");
Object.values(GeneroCine).forEach((g) => console.log("- " + g));

// Mostrar países
console.log("\n=== PAÍSES DE PRODUCCIÓN ===");
Object.values(PaisCine).forEach((p) => console.log("- " + p));
