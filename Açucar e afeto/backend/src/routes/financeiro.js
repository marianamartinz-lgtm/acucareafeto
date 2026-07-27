const express = require("express");
const router = express.Router();

const financeiroController = require("../controllers/financeiroController");


// Listar movimentações
router.get("/", financeiroController.listar);


// Cadastrar movimentação
router.post("/", financeiroController.cadastrar);


// Atualizar movimentação
router.put("/:id", financeiroController.atualizar);


// Excluir movimentação
router.delete("/:id", financeiroController.excluir);


module.exports = router;