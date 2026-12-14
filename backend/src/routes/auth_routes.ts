import { Router } from 'express';
import { AuthController } from '../controllers/auth_controller.ts';

export class AuthRoutes {
    static get router(): Router {
        const router = Router();
        const authController = new AuthController();

        router.post('/login', authController.login);

        return router;
    }
}