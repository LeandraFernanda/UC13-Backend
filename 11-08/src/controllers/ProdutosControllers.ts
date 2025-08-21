import { Request, Response } from "express";
import { ProdutosControllers, Produtos } from "../models/ModelProdutos";

//fazer classe Produtos
const produtos: new Produtos[] = [];

export class ProdutosControllers {
    createUser(req: Request, res: Response): Response {
        const { id, name, price, description } = req.body;
    
        if (!id || !name || !price || !description) {
            return res.status(400).json({ mensagem: "Id, name, price, description precisam ser informados!" });
        }
    
        const produto = new ProdutosControllers(id, name, price, description);
        produtos.push(produto);
    
        return res.status(201).json({ mensagem: "Produto criado com sucesso!", produto: produto });
    }
    listAllUser(req: Request, res: Response): Response {
        return res.status(200).json({ Produtos: Produtos });
    }

    updateUser(req:)