import type { Request, Response } from 'express';
import { LocationService } from '../services/LocationService.ts';

export class LocationsController {
  // US-040: list of registered locations
  public async getLocations(_req: Request, res: Response) {
    try {
      const locations = await LocationService.getLocations();
      return res.status(200).json(locations);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al obtener las ubicaciones' });
    }
  }

  // US-038: register location
  public async createLocation(req: Request, res: Response) {
    try {
      const result = await LocationService.createLocation(req.body);
      return res.status(result.status).json(result);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo registrar la ubicación' });
    }
  }

  // US-040: modify location
  public async updateLocation(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID de ubicación inválido' });
      }

      const result = await LocationService.updateLocation(id, req.body);
      return res.status(result.status).json(result);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo actualizar la ubicación' });
    }
  }
}