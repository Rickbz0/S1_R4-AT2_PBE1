const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.get('/produtos/:pagina', (req, res) => {

    try {
        
        const data = fs.readFileSync('./produtos.json', 'utf-8');
        const produtos = JSON.parse(data);


        const pagina = parseInt(req.params.pagina, 10);
        
        if (isNaN(pagina) || pagina < 1) {

            return res.status(404).send('Página não encontrada');
        }

        const itensPorPagina = 10;
        const inicio = (pagina - 1) * itensPorPagina;
        const fim = inicio + itensPorPagina;

        if (inicio >= produtos.length) {

            return res.status(404).send('Página não encontrada');
        }

        const paginaProdutos = produtos.slice(inicio, fim);
        res.status(200).json(paginaProdutos);

    } catch (error) {
        console.error('Erro ao ler produtos.json', error);
        res.status(500).send('Erro interno do servidor');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
