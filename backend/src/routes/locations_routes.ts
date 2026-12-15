import { Router } from 'express';
import { LocationsController } from '../controllers/locations_controller.ts';
import { auth } from '../middlewares/auth.ts';
import { requireRole } from '../middlewares/role.ts';

export class LocationsRoutes {
    static get router(): Router {
        const router = Router();
        const locationsController = new LocationsController();

        router.get('/', locationsController.getLocations);
        router.post('/', auth, requireRole('admin'), locationsController.createLocation);
        router.put('/:id', auth, requireRole('admin'), locationsController.updateLocation);

        return router;
    }
}