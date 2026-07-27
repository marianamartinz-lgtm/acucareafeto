const express = require("express");
const router = express.Router();

const produtosController = require("../controllers/produtosController");


// Listar produtos
router.get("/", produtosController.listar);


// Cadastrar produto
router.post("/", produtosController.cadastrar);


// Atualizar produto
router.put("/:id", produtosController.atualizar);


// Excluir produto
router.delete("/:id", produtosController.excluir);


module.exports = router;