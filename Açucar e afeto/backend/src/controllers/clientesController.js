const conexao = require("../database/conexao");


// Listar clientes
exports.listar = (req, res) => {

    conexao.query(
        "SELECT * FROM clientes",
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



// Cadastrar cliente
exports.cadastrar = (req, res) => {

    console.log(req.body); // mostra o que está chegando da requisição


    const { nome, telefone, email, endereco } = req.body;


    conexao.query(
        `
        INSERT INTO clientes
        (nome, telefone, email, endereco)
        VALUES (?, ?, ?, ?)
        `,
        [
            nome,
            telefone,
            email,
            endereco
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.status(201).json({
                mensagem: "Cliente cadastrado com sucesso!"
            });

        }
    );

};



// Atualizar cliente
exports.atualizar = (req, res) => {

    const { id } = req.params;

    const { nome, telefone, email, endereco } = req.body;


    conexao.query(
        `
        UPDATE clientes
        SET nome=?, telefone=?, email=?, endereco=?
        WHERE id=?
        `,
        [
            nome,
            telefone,
            email,
            endereco,
            id
        ],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Cliente atualizado com sucesso!"
            });

        }
    );

};



// Excluir cliente
exports.excluir = (req, res) => {

    const { id } = req.params;


    conexao.query(
        "DELETE FROM clientes WHERE id=?",
        [id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: erro.message
                });
            }


            res.json({
                mensagem: "Cliente removido com sucesso!"
            });

        }
    );

};