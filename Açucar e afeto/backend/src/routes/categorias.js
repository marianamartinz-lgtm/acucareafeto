const express = require("express");
const router = express.Router();

const categoriaController = require("../controllers/categoriaController");

// Listar categorias
router.get("/", categoriaController.listar);

// Cadastrar categoria
router.post("/", categoriaController.cadastrar);

module.exports = router;