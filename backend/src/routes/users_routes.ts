import { Router } from "express";
import { UserController } from "../controllers/user_controller.ts";

export class UsersRoutes {
    static get router(): Router {
        const router = Router();
        const userController = new UserController();

        router.put('/:id/activation', userController.activateUser);
        router.delete('/:id/activation', userController.deactivateUser);

        return router;
    }
}