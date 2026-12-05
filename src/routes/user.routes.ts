import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import {validateUserPayload, validateUserIdParameter, validateUserSearchQuery} from '../middlewares/validateUser.middleware';

const router = Router();
//los parametros de consulta son opcionales
//siempre definir rutas con sustantivos en plural
//verifican que la ruta que se solicita existe para poder hacer la consulta
//cada ruta llama un metodo que debe estar definida en el contorlador
router.get('/', validateUserSearchQuery, UserController.getAllUsers);
router.post('/', validateUserPayload, UserController.createUser);
router.get('/:id', validateUserIdParameter, UserController.getUserById);
router.patch('/:id', validateUserIdParameter, UserController.updateUser);
router.delete('/:id', validateUserIdParameter, UserController.deleteUser)
//cada ruta se redirige al controlador

export default router;