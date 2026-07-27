const express = require("express");
const router = express.Router();

const clientesController = require("../controllers/clientesController");


// Listar clientes
router.get("/", clientesController.listar);


// Cadastrar cliente
router.post("/", clientesController.cadastrar);


// Atualizar cliente
router.put("/:id", clientesController.atualizar);


// Excluir cliente
router.delete("/:id", clientesController.excluir);


module.exports = router;