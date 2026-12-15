import type { Request, Response } from 'express';
import { InventoryService } from '../services/InventoryService.ts';

export class InventoryController {
  // US-012: View Items Inventory (GET /inventory)
  public async getAllItems(_req: Request, res: Response) {
    try {
      const items = await InventoryService.getAllItems();
      return res.status(200).json(items);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al consultar el inventario' });
    }
  }

  // view individual item (GET /inventory/:id)
  public async getItemById(req: Request, res: Response) {
    try {
      const id = req.params['id'];
      if (!id || id.trim() === '') {
        return res.status(400).json({ message: 'ID de elemento inválido' });
      }

      const item = await InventoryService.getItemById(id.trim());

      if (!item) {
        return res.status(404).json({ message: 'Elemento de inventario no encontrado' });
      }

      return res.status(200).json(item);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al consultar el elemento de inventario' });
    }
  }

  // US-013: View Reports Related to an Inventory Item (GET /inventory/:id/reports)
  public async getReportsByItemId(req: Request, res: Response) {
    try {
      const id = req.params['id'];
      if (!id || id.trim() === '') {
        return res.status(400).json({ message: 'ID de elemento inválido' });
      }

      const result = await InventoryService.getReportsByItemId(id.trim());

      if (!result) {
        return res.status(404).json({ message: 'Elemento de inventario no encontrado' });
      }

      return res.status(200).json(result);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al consultar los reportes del elemento' });
    }
  }
}
