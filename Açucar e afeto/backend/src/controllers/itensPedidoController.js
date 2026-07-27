const conexao = require("../database/conexao");


// Listar itens do pedido
exports.listar = (req, res) => {

    conexao.query(
        "SELECT * FROM itens_pedido",
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }

            res.json(resultado);

        }
    );

};


// Cadastrar item no pedido
exports.cadastrar = (req, res) => {

    const { pedido_id, produto_id, quantidade, preco } = req.body;


    conexao.query(
        `
        INSERT INTO itens_pedido
        (pedido_id, produto_id, quantidade, preco)
        VALUES (?, ?, ?, ?)
        `,
        [
            pedido_id,
            produto_id,
            quantidade,
            preco
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.status(201).json({
                mensagem: "Item adicionado ao pedido!"
            });

        }
    );

};


// Excluir item do pedido
exports.excluir = (req, res) => {

    const { id } = req.params;


    conexao.query(
        "DELETE FROM itens_pedido WHERE id=?",
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Item removido do pedido!"
            });

        }
    );

};