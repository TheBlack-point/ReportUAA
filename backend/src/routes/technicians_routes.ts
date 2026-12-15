import { Router } from 'express';
import { TechniciansController } from '../controllers/technicians_controller.ts';
import { auth } from '../middlewares/auth.ts';
import { requireRole } from '../middlewares/role.ts';

export class TechniciansRoutes {
    static get router(): Router {
        const router = Router();
        const techniciansController = new TechniciansController();

        router.get('/', auth, requireRole('areaManager', 'admin'), techniciansController.getTechnicians);
        router.get('/:id/reports', auth, requireRole('technician'), techniciansController.getAssignedReports);
        return router;
    }
}
