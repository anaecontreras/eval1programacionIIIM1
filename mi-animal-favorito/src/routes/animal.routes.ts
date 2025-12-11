// Imporaciones necesarias
import { Router, Request, Response } from "express";

// Creación del Router
const router = Router();

// Vista del formulario
router.get("/", (req: Request, res: Response) => {
  res.render("formulario");
});

// Recibir y mostrar animal
router.post("/mostrar", (req: Request, res: Response) => {
  const { nombreAnimal } = req.body;
  res.render("resultado", { animal: nombreAnimal });
});

export default router;
