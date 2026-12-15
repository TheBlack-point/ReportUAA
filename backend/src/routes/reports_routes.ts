import { Router } from 'express';
import { ReportController } from '../controllers/report_controller.ts';
import { auth } from '../middlewares/auth.ts';

export class ReportsRoutes {
    static get router(): Router {
        const router = Router();
        const reportController = new ReportController();

        router.get('/count', auth, reportController.countReports);
        router.get('/:id', reportController.getReportById);
        router.get('/:id/status', reportController.getReportStatus);
        router.get('/:id/progress', auth, reportController.getReportProgress);
        router.get('/user/:userId', reportController.getReportsByUserId);
        router.get('/area/:areaId', auth, reportController.getReportsByArea);
        router.patch('/:id/route', reportController.routeReport);
        router.get('/:id/details', reportController.getReportDetails);
        router.post('/', reportController.createReport);
        router.put('/:id/technician', reportController.assignTechnician);
        router.patch('/:id/observations', reportController.registerObservation);
        router.patch('/:id/technician', reportController.reassignTechnician);
        router.patch('/:id/area', auth, reportController.reassignArea);
        router.patch('/:id/service', reportController.startService);
        router.patch('/:id/resolve', reportController.resolveReport);
        router.post('/:id/notify', auth, reportController.notifyArea);

        return router;
    }
}
