const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", // coloque sua senha do MySQL aqui
    database: "acucar_afeto"
});

conexao.connect((erro) => {
    if (erro) {
        console.log("❌ Erro ao conectar ao banco:");
        console.log(erro);
        return;
    }

    console.log("✅ Banco de dados conectado!");
});

module.exports = conexao;