const express = require("express");
const router = express.Router();

const itensPedidoController = require("../controllers/itensPedidoController");


// Listar itens
router.get("/", itensPedidoController.listar);


// Adicionar item ao pedido
router.post("/", itensPedidoController.cadastrar);


// Remover item
router.delete("/:id", itensPedidoController.excluir);


module.exports = router;