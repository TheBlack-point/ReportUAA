import { Router } from "express";
import { UserController } from "../controllers/user_controller.ts";
import { auth } from "../middlewares/auth.ts";
import { requireRole } from "../middlewares/role.ts";

export class UsersRoutes {
    static get router(): Router {
        const router = Router();
        const userController = new UserController();

        router.get('/', auth, userController.getUsers);
        router.post('/', auth, userController.registerUser);
        router.put('/:id/activation', auth, requireRole('admin', 'areaManager'), userController.activateUser);
        router.delete('/:id/activation', auth, requireRole('admin', 'areaManager'), userController.deactivateUser);

        return router;
    }
}