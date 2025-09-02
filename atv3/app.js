const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/eventos", (req, res) => {
    try {

        const data = fs.readFileSync('./eventos.json', 'utf-8');
         
        // CONVERSAO DE JSON EM OBJETO JS
        let eventos = JSON.parse(data);

        const { data: dataFiltro } = req.query;

        if (dataFiltro) {
            eventos = eventos.filter(evento => evento.data === dataFiltro);
        }

        // FILTER filtra os dados que nao correspondem a condição 
        // toLowerCase Torna todas as fontes minusculas 
        // INLCUDES verifica se o texto pesquisado aparece o nome do produto 

        res.status(200).json(eventos);
    } catch (error) {
        console.error("Erro ao ler eventos.json", error);
        res.status(500).send("Erro interno do servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
