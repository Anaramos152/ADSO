import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productId: { type: String, requeried: true, unique:true, trim: true },
    Nombre: { type: String, requeried: true, trim: true },
    Descripcion: { type: String, trim: true},
    Precio: { type: Number, requeried: true},
    Imagen: { type: String, default: "assets/img/fondo.avif"},
    caterogia: { type: String, trim: true },
    stock: { type: Number, default: 0},   
}, { timestamps: true});

const Product = mongoose.model("Product", productSchema);

export default Product;