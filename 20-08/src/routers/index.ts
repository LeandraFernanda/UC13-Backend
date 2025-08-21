import { Router} from 'express';
import { UserController } from '../controllers/UserController';
import { PostController } from '../controllers/PostController';
import { CategoryController } from '../controllers/CategoryController';
import { ProductController } from '../controllers/ProductController';


const router = Router();

// Cria uma instância do UserController
const userController = new UserController();
const postController = new PostController();

// const productController = new ProductController(); // Removido devido ao erro de importação
const categoryController = new CategoryController();

// Define as rotas para os métodos do UserController
router.get('/users', (req, res) => userController.list (req, res));
router.post('/users', (req, res) => userController.create (req, res));

// Define as rotas para os métodos do PostController
router.post('/posts', (req, res) => postController.create (req, res));
// routes.post('/posts', postController.create); // Corrigido para criar posts
router.post('/categories', (req, res) => postController.create (req, res));

//Criar também uma rota POST /categoriesePOST /products :

//para cadastrar novos dados no banco.
router.post('/products', (req, res) => categoryController.create (req, res));
// router.post('/products', productController.create); // Removido devido ao erro de importação
router.get('/products', (req, res) => categoryController.list (req, res));

export default { router };