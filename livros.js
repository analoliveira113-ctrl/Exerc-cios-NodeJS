const express = require('express');
const router = express.Router();

let livros = [
    { id: 1, titulo: "1984", autor: "George Orwell", genero: "Ficção", preco: 30.00, disponivel: true },
    { id: 2, titulo: "Em Decomposição", autor: "Marina Basso", genero: "Ficção", preco: 25.50, disponivel: false }
];

// Buscar livros por título, autor ou gênero + filtros
router.get('/', (req, res) => {
    const { titulo, autor, genero, precoMax, disponivel } = req.query;

    let resultado = livros;

    if (titulo) resultado = resultado.filter(l => l.titulo.toLowerCase().includes(titulo.toLowerCase()));
    if (autor) resultado = resultado.filter(l => l.autor.toLowerCase().includes(autor.toLowerCase()));
    if (genero) resultado = resultado.filter(l => l.genero.toLowerCase() === genero.toLowerCase());
    if (precoMax) resultado = resultado.filter(l => l.preco <= parseFloat(precoMax));
    if (disponivel) resultado = resultado.filter(l => l.disponivel === (disponivel === 'true'));

    res.json(resultado);
});

module.exports = router;
