import { Router } from 'express';
import { AreasController } from '../controllers/areas_controller.ts';
import { auth } from '../middlewares/auth.ts';

export class AreasRoutes {
    static get router(): Router {
        const router = Router();
        const areasController = new AreasController();

        router.get('/', areasController.getAreas);
        router.post('/', auth, areasController.registerArea);
        router.patch('/:id/responsible', auth, areasController.setResponsible);
        return router;
    }
}
