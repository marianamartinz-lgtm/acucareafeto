const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./database/conexao");
const categoriasRoutes = require("./routes/categorias");
const produtosRoutes = require("./routes/produtos");
const authRoutes = require("./routes/auth");
const clientesRoutes = require("./routes/clientes");
const pedidosRoutes = require("./routes/pedidos");
const itensPedidoRoutes = require("./routes/itensPedido");
const estoqueRoutes = require("./routes/estoque");
const financeiroRoutes = require("./routes/financeiro");
const dashboardRoutes = require("./routes/dashboard");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/categorias", categoriasRoutes);
app.use("/produtos", produtosRoutes);
app.use("/auth", authRoutes);
app.use("/clientes", clientesRoutes);
app.use("/pedidos", pedidosRoutes);
app.use("/itens-pedido", itensPedidoRoutes);
app.use("/estoque", estoqueRoutes);
app.use("/financeiro", financeiroRoutes);
app.use("/dashboard", dashboardRoutes);


// Rota de teste
app.get("/", (req, res) => {
    res.json({
        empresa: "Açúcar e Afeto",
        mensagem: "API funcionando com sucesso!",
        versao: "1.0.0"
    });
});

module.exports = app;