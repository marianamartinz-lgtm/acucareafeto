const conexao = require("../database/conexao");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Cadastro de usuário
exports.cadastrar = async (req, res) => {
    try {

        const { nome, email, senha, cargo } = req.body;

        // Verifica se o e-mail já existe
        conexao.query(
            "SELECT * FROM usuarios WHERE email = ?",
            [email],
            async (erro, resultado) => {

                if (erro) {
                    return res.status(500).json({ erro: erro.message });
                }

                if (resultado.length > 0) {
                    return res.status(400).json({
                        mensagem: "E-mail já cadastrado."
                    });
                }

                // Criptografa a senha
                const senhaCriptografada = await bcrypt.hash(senha, 10);

                conexao.query(
                    `INSERT INTO usuarios
                    (nome, email, senha, cargo)
                    VALUES (?, ?, ?, ?)`,
                    [
                        nome,
                        email,
                        senhaCriptografada,
                        cargo
                    ],
                    (erro) => {

                        if (erro) {
                            return res.status(500).json({
                                erro: erro.message
                            });
                        }

                        res.status(201).json({
                            mensagem: "Usuário cadastrado com sucesso!"
                        });

                    }
                );

            }
        );

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }
};

// Login
exports.login = (req, res) => {

    const { email, senha } = req.body;

    conexao.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email],
        async (erro, resultado) => {

            if (erro)
                return res.status(500).json({ erro: erro.message });

            if (resultado.length === 0)
                return res.status(401).json({
                    mensagem: "Usuário não encontrado."
                });

            const usuario = resultado[0];

            const senhaCorreta = await bcrypt.compare(
                senha,
                usuario.senha
            );

            if (!senhaCorreta)
                return res.status(401).json({
                    mensagem: "Senha incorreta."
                });

            const token = jwt.sign(
                {
                    id: usuario.id,
                    cargo: usuario.cargo
                },
                "acucar_afeto_secret",
                {
                    expiresIn: "8h"
                }
            );

            res.json({
                mensagem: "Login realizado com sucesso!",
                token,
                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email,
                    cargo: usuario.cargo
                }
            });

        }
    );

};