const conexao = require("../database/conexao");

// Listar categorias
exports.listar = (req, res) => {
    const sql = "SELECT * FROM categorias ORDER BY nome";

    conexao.query(sql, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({
                erro: "Erro ao listar categorias"
            });
        }

        res.json(resultados);
    });
};

// Cadastrar categoria
exports.cadastrar = (req, res) => {
    const { nome, descricao } = req.body;

    const sql = `
        INSERT INTO categorias (nome, descricao)
        VALUES (?, ?)
    `;

    conexao.query(sql, [nome, descricao], (erro) => {
        if (erro) {
            return res.status(500).json({
                erro: "Erro ao cadastrar categoria"
            });
        }

        res.status(201).json({
            mensagem: "Categoria cadastrada com sucesso!"
        });
    });
};