const express = require("express");
const { prepararDocumentoEditable } = require("../services/documento.service");

const router = express.Router();

router.post("/generar", async (req, res) => {
  try {
    const datos = req.body;

    if (!datos.nombre || !datos.tipoPeticion || !datos.entidad) {
      return res.status(400).json({
        ok: false,
        mensaje: "Nombre, tipo de petición y entidad son obligatorios."
      });
    }

    const documentoEditable = await prepararDocumentoEditable(datos);

    return res.json({
      ok: true,
      mensaje: "Solicitud recibida correctamente.",
      modo: "mock",
      estado: "recibida",
      linkDocumento: null,
      documentoEditable
    });
  } catch (error) {
    console.error("Error al generar petición:", error.message);

    return res.status(500).json({
      ok: false,
      mensaje: "No fue posible procesar la solicitud."
    });
  }
});

module.exports = router;
