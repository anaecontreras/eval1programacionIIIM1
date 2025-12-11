// Imporaciones necesarias
import express from "express";
import path from "path";
import animalRoutes from "./routes/animal.routes";

// Declaraciones y creación del objeto de nuestro proyecto
const app = express();
const PORT = 3000;

// Configuración de vistas
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

// Configuración de Ruta
app.use("/", animalRoutes);

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
