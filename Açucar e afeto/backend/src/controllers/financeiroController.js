const conexao = require("../database/conexao");


// Listar movimentações financeiras
exports.listar = (req, res) => {

    conexao.query(
        "SELECT * FROM financeiro",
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


// Cadastrar movimentação
exports.cadastrar = (req, res) => {

    const { tipo, descricao, valor, data } = req.body;


    conexao.query(
        `
        INSERT INTO financeiro
        (tipo, descricao, valor, data)
        VALUES (?, ?, ?, ?)
        `,
        [
            tipo,
            descricao,
            valor,
            data
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.status(201).json({
                mensagem: "Movimentação cadastrada com sucesso!"
            });

        }
    );

};


// Atualizar movimentação
exports.atualizar = (req, res) => {

    const { id } = req.params;

    const { tipo, descricao, valor, data } = req.body;


    conexao.query(
        `
        UPDATE financeiro
        SET tipo=?, descricao=?, valor=?, data=?
        WHERE id=?
        `,
        [
            tipo,
            descricao,
            valor,
            data,
            id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Movimentação atualizada com sucesso!"
            });

        }
    );

};


// Excluir movimentação
exports.excluir = (req, res) => {

    const { id } = req.params;


    conexao.query(
        "DELETE FROM financeiro WHERE id=?",
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Movimentação removida com sucesso!"
            });

        }
    );

};