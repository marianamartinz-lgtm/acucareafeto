const conexao = require("../database/conexao");


// Resumo do sistema
exports.resumo = (req, res) => {

    const dados = {};

    conexao.query(
        "SELECT COUNT(*) AS total FROM clientes",
        (erro, clientes) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            dados.clientes = clientes[0].total;


            conexao.query(
                "SELECT COUNT(*) AS total FROM produtos",
                (erro, produtos) => {

                    if (erro) {
                        return res.status(500).json({
                            erro: erro.message
                        });
                    }


                    dados.produtos = produtos[0].total;


                    conexao.query(
                        "SELECT COUNT(*) AS total FROM pedidos",
                        (erro, pedidos) => {

                            if (erro) {
                                return res.status(500).json({
                                    erro: erro.message
                                });
                            }


                            dados.pedidos = pedidos[0].total;


                            conexao.query(
                                "SELECT SUM(valor_total) AS total FROM pedidos",
                                (erro, vendas) => {

                                    if (erro) {
                                        return res.status(500).json({
                                            erro: erro.message
                                        });
                                    }


                                    dados.vendas = vendas[0].total || 0;


                                    res.json(dados);

                                }
                            );

                        }
                    );

                }
            );

        }
    );

};