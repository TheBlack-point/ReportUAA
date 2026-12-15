import type { Request, Response } from 'express';
import { AreaService } from '../services/areaservice.ts';

export class AreasController {
  // US-014: available areas to reassign a report
  // US-031: view areas with their responsible
  public async getAreas(_req: Request, res: Response) {
    try {
      const areas = await AreaService.getAreasWithResponsible();

      return res.status(200).json(areas);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al obtener las áreas' });
    }
  }

  // US-030: register area
  public async registerArea(req: Request, res: Response) {
    try {
      if (res.locals.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Acceso denegado' });
      }

      const name = req.body?.name;
      if (typeof name !== 'string' || name.trim() === '' || name.trim().length > 100) {
        return res.status(400).json({ message: 'name es obligatorio y debe tener máximo 100 caracteres' });
      }

      const result = await AreaService.registerArea(name);
      if (!result.ok) {
        return res.status(result.status).json({ message: result.message });
      }

      return res.status(201).json(result.area);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo registrar el área' });
    }
  }

  // US-030: set area responsible
  public async setResponsible(req: Request, res: Response) {
    try {
      if (res.locals.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Acceso denegado' });
      }

      const idArea = Number(req.params['id']);
      if (!Number.isInteger(idArea) || idArea <= 0) {
        return res.status(400).json({ message: 'ID de área inválido' });
      }

      const idUser = req.body?.userId;
      if (!Number.isInteger(idUser) || idUser <= 0) {
        return res.status(400).json({ message: 'userId es obligatorio y debe ser un número entero mayor a 0' });
      }

      const result = await AreaService.setResponsible(idArea, idUser);
      if (!result.ok) {
        return res.status(result.status).json({ message: result.message });
      }

      return res.status(200).json({ message: result.message, area: result.area });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo asignar el responsable del área' });
    }
  }
}
