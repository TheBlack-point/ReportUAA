import type { Request, Response } from 'express';
import { Area } from '../models/index.ts';

export class AreasController {
  // US-014: available areas to reassign a report
  public async getAreas(_req: Request, res: Response) {
    try {
      const areas = await Area.findAll({
        attributes: ['idArea', 'name'],
        order: [['name', 'ASC']],
      });

      return res.status(200).json(areas);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al obtener las áreas' });
    }
  }
}
