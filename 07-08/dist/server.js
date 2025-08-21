"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
// Rota GET para a raiz
app.get('/', (req, res) => {
    res.send('🚀 Servidor TypeScript rodando!');
});
// 🔹 GET
app.get('/usuarios', (req, res) => {
    return res.status(200).json({ mensagem: 'Lista de usuários' });
});
// 🔹 POST
app.post('/usuarios', (req, res) => {
    const { nome } = req.body;
    if (!nome)
        return res.status(400).json({ mensagem: 'Nome é obrigatório!' });
    return res.status(201).json({ mensagem: `Usuário ${nome} criado com sucesso!` });
});
// 🔹 PUT
app.put('/usuarios/:id', (req, res) => {
    return res.status(200).json({ mensagem: 'Usuário atualizado completamente!' });
});
// 🔹 PATCH
app.patch('/usuarios/:id', (req, res) => {
    return res.status(200).json({ mensagem: 'Usuário atualizado parcialmente!' });
});
// 🔹 DELETE
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    if (!id)
        return res.status(400).json({ mensagem: 'ID não enviado' });
    return res.status(204).send(); // Sem conteúdo
});
// Define um middleware chamado "porteiroMiddleware"
// Middleware é uma função que intercepta a requisição antes de ela chegar à rota final
// NextFunction é o tipo da função next(). Se você não chamar next(), a requisição fica presa no middleware e não chega na rota final
const porteiroMiddleware = (req, res, next) => {
    // Exibe no console o caminho da URL acessada na requisição
    console.log(`📢 Requisição recebida em: ${req.url}`);
    // Chama a função "next" para permitir que a requisição continue para o próximo middleware ou rota
    next();
};
// Aplica o middleware "porteiroMiddleware" de forma global
// Isso significa que ele será executado em **todas as requisições**, independentemente da rota
app.use(porteiroMiddleware);
// Middleware que trata requisições que não bateram em nenhuma rota definida
app.use((req, res) => {
    // Retorna uma resposta com status HTTP 404 (Não Encontrado)
    // E envia um JSON com a mensagem personalizada
    return res.status(404).json({ mensagem: 'Rota não encontrada!' });
});
//Esse middleware não chama next(). Isso é proposital.
//Ele é executado por último, quando nenhuma das rotas anteriores foi atendida. Detalhe: ele deve ser criado por último, depois de todas as rotas.
//Ou seja: se o Express chegar até aqui, é porque nenhuma rota válida foi encontrada para a URL solicitada → então ele retorna um erro 404.
app.get(req, Request, res, Response);
Response => {
    return;
    const myDescription = {
        name: 'Leandra',
        age: 42,
        description: 'Estudante da escola Senac!'
    };
};
// Iniciando o servidor
app.listen(PORT, () => {
    console.log(`🔥 Servidor rodando em http://localhost:${PORT}`);
});
