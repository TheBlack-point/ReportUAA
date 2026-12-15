import { Router } from 'express';
import { InventoryController } from '../controllers/inventory_controller.ts';
import { auth } from '../middlewares/auth.ts';

export class InventoryRoutes {
  static get router(): Router {
    const router = Router();
    const inventoryController = new InventoryController();

    router.get('/', auth, inventoryController.getAllItems);
    router.get('/:id', auth, inventoryController.getItemById);
    router.get('/:id/reports', auth, inventoryController.getReportsByItemId);

    return router;
  }
}
