import { Router } from 'express';
import { InventoryController } from '../controllers/inventory_controller.ts';
import { auth } from '../middlewares/auth.ts';
import { requireRole } from '../middlewares/role.ts';

export class InventoryRoutes {
  static get router(): Router {
    const router = Router();
    const inventoryController = new InventoryController();

    router.get('/', auth, requireRole('admin'), inventoryController.getAllItems);
    router.get('/:id', auth, requireRole('admin'), inventoryController.getItemById);
    router.get('/:id/reports', auth, requireRole('admin'), inventoryController.getReportsByItemId);

    return router;
  }
}
