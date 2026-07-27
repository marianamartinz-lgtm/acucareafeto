const conexao = require("../database/conexao");


// Listar pedidos
exports.listar = (req, res) => {

    conexao.query(
        "SELECT * FROM pedidos",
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


// Cadastrar pedido
exports.cadastrar = (req, res) => {

    const { cliente_id, data_pedido, status, valor_total } = req.body;


    conexao.query(
        `
        INSERT INTO pedidos
        (cliente_id, data_pedido, status, valor_total)
        VALUES (?, ?, ?, ?)
        `,
        [
            cliente_id,
            data_pedido,
            status,
            valor_total
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.status(201).json({
                mensagem: "Pedido cadastrado com sucesso!"
            });

        }
    );

};


// Atualizar pedido
exports.atualizar = (req, res) => {

    const { id } = req.params;

    const { status, valor_total } = req.body;


    conexao.query(
        `
        UPDATE pedidos
        SET status=?, valor_total=?
        WHERE id=?
        `,
        [
            status,
            valor_total,
            id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Pedido atualizado com sucesso!"
            });

        }
    );

};


// Excluir pedido
exports.excluir = (req, res) => {

    const { id } = req.params;


    conexao.query(
        "DELETE FROM pedidos WHERE id=?",
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Pedido removido com sucesso!"
            });

        }
    );

};