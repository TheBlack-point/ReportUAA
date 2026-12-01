import type { Request, Response } from 'express';
import { Report, Technician } from '../models/index.ts';

export class TechniciansController {
  // US-016: View Assigned Reports
  public async getAssignedReports(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID de técnico inválido' });
      }

      const technician = await Technician.findByPk(id);
      if (!technician) {
        return res.status(404).json({ message: 'Técnico no encontrado' });
      }

      const reports = await Report.findAll({
        where: { fk_idTechnician: id },
        attributes: ['idReport', 'description', 'priority', 'status'],
        order: [['priority', 'DESC'], ['idReport', 'ASC']],
      });

      if (reports.length === 0) {
        return res.status(200).json({ message: 'No tienes reportes asignados', reports: [] });
      }

      return res.status(200).json({ message: 'Reportes asignados', reports });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al obtener los reportes asignados' });
    }
  }
}
