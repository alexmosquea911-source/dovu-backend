import express from "express";
import fetch from "node-fetch";

const router = express.Router();

// Simulación de pago
router.post("/paypal", async (req, res) => {
  res.json({ message: "Pago simulado con PayPal (sandbox)" });
});

router.post("/mercadopago", async (req, res) => {
  res.json({ message: "Pago simulado con MercadoPago (sandbox)" });
});

export default router;
