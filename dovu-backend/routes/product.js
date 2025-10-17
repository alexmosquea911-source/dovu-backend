import express from "express";
import Product from "./models/Product.js";

const router = express.Router();

// Obtener productos
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Crear producto
router.post("/", async (req, res) => {
  try {
    const { name, description, price, image, sellerId } = req.body;
    const newProduct = await Product.create({ name, description, price, image, sellerId });
    res.json(newProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
