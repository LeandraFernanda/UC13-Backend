import express, { Application } from "express";
import router from "./router/UserRouter";

const app: Application = express();
const PORTA: number = 3000;

app.use(express.json()); // DEFINE QUE MINHA API TRABALHA COM JSON

app.use(router); //QUERO UTILIZAR MINHAS ROTAS

app.listen(PORTA, ():void => {
    console.log(`🚀 Servidor rodando na porta ${PORTA}`);
})
