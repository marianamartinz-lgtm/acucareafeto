const express = require("express");
const router = express.Router();

const pedidosController = require("../controllers/pedidosController");


// Listar pedidos
router.get("/", pedidosController.listar);


// Cadastrar pedido
router.post("/", pedidosController.cadastrar);


// Atualizar pedido
router.put("/:id", pedidosController.atualizar);


// Excluir pedido
router.delete("/:id", pedidosController.excluir);


module.exports = router;