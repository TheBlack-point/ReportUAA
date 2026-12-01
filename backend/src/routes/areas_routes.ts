import { Router } from 'express';
import { AreasController } from '../controllers/areas_controller.ts';

export class AreasRoutes {
    static get router(): Router {
        const router = Router();
        const areasController = new AreasController();

        router.get('/', areasController.getAreas);
        return router;
    }
}
