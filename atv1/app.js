const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => {
    try {

        const data = fs.readFileSync('./usuarios.json', 'utf-8');

        // Converte o conteudo do arquivo JSON para objeto JS
        const usuarios = JSON.parse(data);

        // Retorna os usuarios com resultado 200
        res.status(200).json(usuarios);

    } catch (error) {
        console.error("Erro ao ler o arquivo json!", error);
        res.status(500).send("Erro interno do servidor");
    }
});
 
    // obrigatorio ser a ultima LINHA!!!
    
    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
