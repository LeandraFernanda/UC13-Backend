import express, { Application, NextFunction, Request, response, Response } from 'express';


const app: Application = express();
const PORT: number = 3000;

app.use(express.json());


// Rota GET para a raiz
app.get('/', (req: Request, res: Response): void => {
    res.send('🚀 Servidor TypeScript rodando!');
  });

// 🔹 GET
app.get('/usuarios', (req: Request, res: Response): Response => {
  return res.status(200).json({ mensagem: 'Lista de usuários' });
});

// 🔹 POST
app.post('/usuarios', (req: Request, res: Response): Response => {
  const { nome } = req.body;
  if (!nome) return res.status(400).json({ mensagem: 'Nome é obrigatório!' });
  return res.status(201).json({ mensagem: `Usuário ${nome} criado com sucesso!` });
});

// 🔹 PUT
app.put('/usuarios/:id', (req: Request, res: Response): Response => {
  return res.status(200).json({ mensagem: 'Usuário atualizado completamente!' });
});

// 🔹 PATCH
app.patch('/usuarios/:id', (req: Request, res: Response): Response => {
  return res.status(200).json({ mensagem: 'Usuário atualizado parcialmente!' });
});

// 🔹 DELETE
app.delete('/usuarios/:id', (req: Request, res: Response): Response => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ mensagem: 'ID não enviado' });
  return res.status(204).send(); // Sem conteúdo
});

// Define um middleware chamado "porteiroMiddleware"
// Middleware é uma função que intercepta a requisição antes de ela chegar à rota final
// NextFunction é o tipo da função next(). Se você não chamar next(), a requisição fica presa no middleware e não chega na rota final
const porteiroMiddleware = (req: Request, res: Response, next: NextFunction) => {
  
    // Exibe no console o caminho da URL acessada na requisição
    console.log(`📢 Requisição recebida em: ${req.url}`);
  
    // Chama a função "next" para permitir que a requisição continue para o próximo middleware ou rota
    next();
  };
  
  // Aplica o middleware "porteiroMiddleware" de forma global
  // Isso significa que ele será executado em **todas as requisições**, independentemente da rota
  app.use(porteiroMiddleware);


  //Esse middleware não chama next(). Isso é proposital.
  
  //Ele é executado por último, quando nenhuma das rotas anteriores foi atendida. Detalhe: ele deve ser criado por último, depois de todas as rotas.
  
  //Ou seja: se o Express chegar até aqui, é porque nenhuma rota válida foi encontrada para a URL solicitada → então ele retorna um erro 404.

  app.get('/descricao', (req:Request, res:Response):Response => {
    
    return res.status(200).json({nome: 'Le', idade: '42', descricao: 'Estudante da escola Senac!'});
    
  });

  // Pegar o horario e o dia e aparecer quando rodar o servidor

  app.get('/horario', (req:Request, res:Response):Response => {
    
    return res.status(200).json({dia: new Date().toLocaleDateString(), horario: new Date().toLocaleTimeString()});
    
  });  // requisição que mostra dia e hora no momento da solicitação da requisição no THUNDER

  //Cria r uma rota POST /comentarios que recebe um JSON com "texto".
  //Retorne no status (400) se o corpo da requisição estiver vazio
  //retorno (201) se recebido corretamente

  app.post('/comentarios', (req:Request, res:Response):Response => {
    const { texto } = req.body;
    if (!texto) return res.status(400).json({ mensagem: 'Texto vazio!' });
    return res.status(201).json({ mensagem: `Comentario criado com sucesso!` });
  });


    
app.use((req: Request, res: Response): Response => {
  
    // Retorna uma resposta com status HTTP 404 (Não Encontrado)
    // E envia um JSON com a mensagem personalizada
    return res.status(404).json({ mensagem: 'Rota não encontrada!' });
  }); //Este middleware fica sempre no final
  

// Iniciando o servidor
app.listen(PORT, (): void => {
        console.log(`🔥 Servidor rodando em http://localhost:${PORT}`);
    }); //Este servidor da porta fica por último
