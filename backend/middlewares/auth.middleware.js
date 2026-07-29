// middlewares/auth.middleware.js

import jwt from "jsonwebtoken";
import Users from "../models/user.js";

// Verificar Token
export const verificarToken = async (req, res, next) => {
    try {
        // Obtener el encabezado Authorization
        const authHeader = req.headers.authorization;

        console.log("Authorization:", authHeader);

        // Validar que exista y tenga el formato Bearer
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token requerido, por favor inicie sesión"
            });
        }

        // Obtener solo el token
        const token = authHeader.split(" ")[1];

        console.log("Token:", token);

        // Verificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded:", decoded);

        // Buscar el usuario
        const usuario = await Users.findById(decoded.id).select("-password");

        if (!usuario) {
            return res.status(401).json({
                message: "Usuario no encontrado"
            });
        }

        req.usuario = usuario;

        next();

    } catch (error) {
        console.error(error);

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Token expirado, inicie sesión nuevamente"
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                message: "Token inválido"
            });
        }

        return res.status(500).json({
            message: "Error en la autenticación",
            error: error.message
        });
    }
};

// Solo administradores
export const soloAdmin = (req, res, next) => {
    if (req.usuario.rol !== "admin") {
        return res.status(403).json({
            message: "Acceso denegado. Solo administradores."
        });
    }

    next();
};

// Solo usuarios
export const soloUser = (req, res, next) => {
    if (req.usuario.rol !== "user") {
        return res.status(403).json({
            message: "Acceso denegado. Solo usuarios."
        });
    }

    next();
};