const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {

        // le o arquivo usuarios.json
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        let usuarios = JSON.parse(data);

        const { nome } = req.query;

        if (nome) {
            usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nome.toLowerCase()));
        }

        // quando tudo certo retorna 200
        res.status(200).json(usuarios);

    } catch (error) {
        console.error("Erro ao ler o arquivo json!", error);
        res.status(500).send("Erro interno do servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
