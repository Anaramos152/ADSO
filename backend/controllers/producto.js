import Product from "../models/producto.js";

// Obtener todos los productos
export const getProductos = async (req, res) => {
    try {
        const productos = await Product.find();
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({
            message: "Error al obtener los productos",
            error: error.message
        });
    }
};

// Obtener producto por ID
export const getProductoPorId = async (req, res) => {
    try {
        const producto = await Product.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.status(200).json(producto);

    } catch (error) {
        res.status(500).json({
            message: "Error al obtener el producto",
            error: error.message
        });
    }
};

// Crear un nuevo producto
export const creaProducto = async (req, res) => {
    try {
        const {
            productId,
            Nombre,
            Descripcion,
            Precio,
            Imagen,
            categoria,
            stock
        } = req.body;

        // Validar campos
        if (
            !productId ||
            !Nombre ||
            !Descripcion ||
            !Precio ||
            !Imagen ||
            !categoria ||
            stock === undefined
        ) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        // Verificar si ya existe el producto
        const existeProducto = await Product.findOne({ productId });

        if (existeProducto) {
            return res.status(400).json({
                message: "El producto ya existe"
            });
        }

        // Crear producto
        const nuevoProducto = new Product({
            productId,
            Nombre,
            Descripcion,
            Precio,
            Imagen,
            categoria,
            stock
        });

        await nuevoProducto.save();

        res.status(201).json({
            message: "Producto creado exitosamente",
            producto: nuevoProducto
        });

    } catch (error) {
        res.status(500).json({
            message: "Error al crear el producto",
            error: error.message
        });
    }
};

// Actualizar producto
export const actualizarProducto = async (req, res) => {
    try {
        const productoActualizado = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!productoActualizado) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.status(200).json({
            message: "Producto actualizado correctamente",
            producto: productoActualizado
        });

    } catch (error) {
        res.status(500).json({
            message: "Error al actualizar el producto",
            error: error.message
        });
    }
};

// Eliminar producto
export const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Product.findByIdAndDelete(req.params.id);

        if (!productoEliminado) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.status(200).json({
            message: "Producto eliminado exitosamente"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error al eliminar el producto",
            error: error.message
        });
    }
};