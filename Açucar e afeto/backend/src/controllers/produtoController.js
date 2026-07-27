const conexao = require("../database/conexao");

// Listar produtos
exports.listar = (req, res) => {
    const sql = `
        SELECT
            produtos.*,
            categorias.nome AS categoria
        FROM produtos
        LEFT JOIN categorias
            ON produtos.categoria_id = categorias.id
        ORDER BY produtos.nome
    `;

    conexao.query(sql, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                erro: "Erro ao listar produtos."
            });
        }

        res.json(resultados);
    });
};

// Cadastrar produto
exports.cadastrar = (req, res) => {

    const {
        categoria_id,
        nome,
        descricao,
        preco,
        estoque
    } = req.body;

    const sql = `
        INSERT INTO produtos
        (
            categoria_id,
            nome,
            descricao,
            preco,
            estoque
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    conexao.query(
        sql,
        [
            categoria_id,
            nome,
            descricao,
            preco,
            estoque
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: "Erro ao cadastrar produto."
                });
            }

            res.status(201).json({
                mensagem: "Produto cadastrado com sucesso!"
            });

        }
    );

};