import { Router } from 'express';
import { AuthController } from '../controllers/auth_controller.ts';
import { allowedNetwork } from '../middlewares/network.ts';

export class AuthRoutes {
    static get router(): Router {
        const router = Router();
        const authController = new AuthController();

        router.post('/login', authController.login);
        router.post('/reporter', allowedNetwork, authController.reporterLogin);

        return router;
    }
}