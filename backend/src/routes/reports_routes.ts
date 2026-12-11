import { Router } from 'express';
import { ReportController } from '../controllers/report_controller.ts';

export class ReportsRoutes {
    static get router(): Router {
        const router = Router();
        const reportController = new ReportController();

        router.get('/:id', reportController.getReportById);
        router.get('/:id/status', reportController.getReportStatus);
        router.get('/user/:userId', reportController.getReportsByUserId);
        router.patch('/:id/route', reportController.routeReport);
        router.get('/:id/details', reportController.getReportDetails);
        router.post('/', reportController.createReport);
        router.put('/:id/technician', reportController.assignTechnician);
        router.patch('/:id/observations', reportController.registerObservation);
        router.patch('/:id/technician', reportController.reassignTechnician);
        router.patch('/:id/area', reportController.reassignArea);

        router.patch('/:id/service', reportController.startService);
        return router;
    }
}
