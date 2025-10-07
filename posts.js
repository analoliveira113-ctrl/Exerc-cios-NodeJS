const express = require('express');
const router = express.Router();

// Mock data (simulando um banco de dados)
let posts = [{ id: 1, titulo: "Primeiro Post", conteudo: "Conteúdo do primeiro post." }];

// Rota para CRIAR um novo post (Create)
router.post('/', (req, res) => {
    // Lógica para adicionar um novo post
    res.status(201).json({ message: "Post criado com sucesso!" });
});

// Rota para LER todos os posts (Read)
router.get('/', (req, res) => {
    res.json(posts);
});

// Rota para LER um post específico (Read)
router.get('/:id', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));
    if (!post) return res.status(404).send('Post não encontrado.');
    res.json(post);
});

// Rota para ATUALIZAR um post (Update)
router.put('/:id', (req, res) => {
    // Lógica para atualizar o post
    res.json({ message: `Post ${req.params.id} atualizado com sucesso!` });
});

// Rota para DELETAR um post (Delete)
router.delete('/:id', (req, res) => {
    // Lógica para deletar o post
    res.json({ message: `Post ${req.params.id} deletado com sucesso!` });
});

// Rota para adicionar um comentário a um post
    router.post('/:id/comentarios', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));
    if (!post) return res.status(404).send('Post não encontrado.');

    const { autor, texto } = req.body;
    if (!autor || !texto) {
        return res.status(400).json({ message: "Autor e texto do comentário são obrigatórios." });
    }

    const comentario = {
        id: post.comentarios.length + 1,
        autor,
        texto
    };
    post.comentarios.push(comentario);

    res.status(201).json({ message: "Comentário adicionado com sucesso!", comentario });

// Rota para excluir um comentário de um post
router.delete('/:postId/comentarios/:comentarioId', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.postId));
    if (!post) return res.status(404).send('Post não encontrado.');

// Garante que o array de comentários existe
    if (!post.comentarios) post.comentarios = [];

    const comentarioIndex = post.comentarios.findIndex(c => c.id === parseInt(req.params.comentarioId));
    if (comentarioIndex === -1) {
        return res.status(404).json({ message: "Comentário não encontrado." });
    }

    post.comentarios.splice(comentarioIndex, 1);

    res.json({ message: "Comentário excluído com sucesso!" });
});
});

module.exports = router;