const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {
    try {
        const data = fs.readFileSync('./livros.json', 'utf-8');

         // CONVERSAO DE JSON EM OBJETO JS
        let livros = JSON.parse(data);

        const { autor, titulo, ano } = req.query;

        if ( titulo ) {
            livros = livros.filter(livro => livro.titulo.toLowerCase().includes(titulo.toLowerCase()));
        }

        if ( autor ) {
            livros = livros.filter(livro => livro.autor.toLowerCase().includes(autor.toLowerCase()));
        }

        if ( ano ) {
            const ano = parseInt(ano, 10);
            if (!isNaN(ano)) {livros = livros.filter(livro => livro.ano >= ano);}
        }

        // FILTER filtra os dados que nao correspondem a condição 
        // toLowerCase Torna todas as fontes minusculas 
        // INLCUDES verifica se o texto pesquisado aparece o nome do produto

        res.status(200).json(livros);
    } catch (error) {
        console.error("Erro ao ler livros.json", error);
        res.status(500).send("Erro interno do servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
