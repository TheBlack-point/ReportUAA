import { Router } from 'express';
import { TechniciansController } from '../controllers/technicians_controller.ts';

export class TechniciansRoutes {
    static get router(): Router {
        const router = Router();
        const techniciansController = new TechniciansController();

        router.get('/:id/reports', techniciansController.getAssignedReports);
        return router;
    }
}
