const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboardController");


// Resumo do sistema
router.get("/", dashboardController.resumo);


module.exports = router;