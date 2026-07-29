import { Router } from "express";
import { verificarToken, soloAdmin } from "../middlewares/auth.middleware.js";

import {
    getProductos,
    getProductoPorId,
    creaProducto,
    actualizarProducto,
    eliminarProducto,
} from "../controllers/producto.js";

const router = Router();

router.get("/productos", getProductos);
router.get("/productos/:id", getProductoPorId);


router.post("/productos", verificarToken, soloAdmin, creaProducto);
router.put("/productos/:id", verificarToken, soloAdmin, actualizarProducto);
router.delete("/productos/:id", verificarToken, soloAdmin, eliminarProducto);

export default router;