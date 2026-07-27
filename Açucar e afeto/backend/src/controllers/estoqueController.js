const conexao = require("../database/conexao");


// Listar estoque
exports.listar = (req, res) => {

    conexao.query(
        "SELECT * FROM estoque",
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


// Adicionar estoque
exports.adicionar = (req, res) => {

    const { produto_id, quantidade } = req.body;


    conexao.query(
        `
        INSERT INTO estoque
        (produto_id, quantidade)
        VALUES (?, ?)
        `,
        [
            produto_id,
            quantidade
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.status(201).json({
                mensagem: "Estoque adicionado com sucesso!"
            });

        }
    );

};


// Atualizar estoque
exports.atualizar = (req, res) => {

    const { id } = req.params;

    const { quantidade } = req.body;


    conexao.query(
        `
        UPDATE estoque
        SET quantidade=?
        WHERE id=?
        `,
        [
            quantidade,
            id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Estoque atualizado com sucesso!"
            });

        }
    );

};


// Remover estoque
exports.excluir = (req, res) => {

    const { id } = req.params;


    conexao.query(
        "DELETE FROM estoque WHERE id=?",
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Registro de estoque removido!"
            });

        }
    );

};