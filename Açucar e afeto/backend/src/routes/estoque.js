const express = require("express");
const router = express.Router();

const estoqueController = require("../controllers/estoqueController");


// Listar estoque
router.get("/", estoqueController.listar);


// Adicionar estoque
router.post("/", estoqueController.adicionar);


// Atualizar estoque
router.put("/:id", estoqueController.atualizar);


// Excluir estoque
router.delete("/:id", estoqueController.excluir);


module.exports = router;