const conexao = require("../database/conexao");


// Listar produtos
exports.listar = (req, res) => {

    conexao.query(
        "SELECT * FROM produtos",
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


// Cadastrar produto
exports.cadastrar = (req, res) => {

    const { nome, descricao, preco, quantidade, categoria_id } = req.body;


    conexao.query(
        `
        INSERT INTO produtos
        (nome, descricao, preco, quantidade, categoria_id)
        VALUES (?, ?, ?, ?, ?)
        `,
        [
            nome,
            descricao,
            preco,
            quantidade,
            categoria_id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.status(201).json({
                mensagem: "Produto cadastrado com sucesso!"
            });

        }
    );

};


// Atualizar produto
exports.atualizar = (req, res) => {

    const { id } = req.params;

    const { nome, descricao, preco, quantidade, categoria_id } = req.body;


    conexao.query(
        `
        UPDATE produtos
        SET nome=?, descricao=?, preco=?, quantidade=?, categoria_id=?
        WHERE id=?
        `,
        [
            nome,
            descricao,
            preco,
            quantidade,
            categoria_id,
            id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Produto atualizado com sucesso!"
            });

        }
    );

};


// Excluir produto
exports.excluir = (req, res) => {

    const { id } = req.params;


    conexao.query(
        "DELETE FROM produtos WHERE id=?",
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Produto removido com sucesso!"
            });

        }
    );

};