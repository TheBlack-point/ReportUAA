import { Router } from 'express';
import { ReportController } from '../controllers/report_controller.ts';
import { auth } from '../middlewares/auth.ts';
import { requireRole } from '../middlewares/role.ts';
import { allowedNetwork } from '../middlewares/network.ts';
import { uploadPhotos } from '../middlewares/upload.ts';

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
        router.get('/:id/details', auth, reportController.getReportDetails);
        router.post('/', allowedNetwork, auth, requireRole('reporter'), reportController.createReport);
        router.post('/:id/evidence', allowedNetwork, auth, requireRole('reporter'), uploadPhotos, reportController.uploadEvidence);
        router.put('/:id/technician', auth, requireRole('areaManager'), reportController.assignTechnician);
        router.patch('/:id/observations', auth, requireRole('technician'), reportController.registerObservation);
        router.patch('/:id/technician', auth, requireRole('areaManager'), reportController.reassignTechnician);
        router.patch('/:id/area', auth, requireRole('areaManager'), reportController.reassignArea);
        router.patch('/:id/service', auth, requireRole('technician'), reportController.startService);
        router.patch('/:id/resolve', auth, requireRole('technician'), reportController.resolveReport);
        router.post('/:id/notify', auth, reportController.notifyArea);

        return router;
    }
}
