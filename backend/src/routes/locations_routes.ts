import { Router } from 'express';
import { LocationsController } from '../controllers/locations_controller.ts';

export class LocationsRoutes {
    static get router(): Router {
        const router = Router();
        const locationsController = new LocationsController();

        router.get('/', locationsController.getLocations);
        router.post('/', locationsController.createLocation);
        router.put('/:id', locationsController.updateLocation);

        return router;
    }
}