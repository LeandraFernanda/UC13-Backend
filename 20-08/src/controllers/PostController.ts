import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { User } from '../models/User';
import { Post } from '../models/Post';

export class PostController { 
    private postRepository = AppDataSource.getRepository(Post); 
    private userRepository = AppDataSource.getRepository(User); 
    
    async create(req: Request, res: Response) {
        const { title, userId } = req.body;

         const post = this.postRepository.create({ title, user: { id: userId } });
    await this.postRepository.save(post);
    return res.status(201).json(post);
    }
}// Cria a classe PostController, que contém os métodos para manipular posts
