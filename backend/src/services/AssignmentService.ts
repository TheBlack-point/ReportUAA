import { Report, Technician } from '../models/index.ts';

export class AssignmentService {
    static async assignTechnician(reportId: number, technicianId: number) {
        const report = await Report.findByPk(reportId);

        if(!report) {
            throw new Error('Reporte no encontrado');
        }

        const technician = await Technician.findByPk(technicianId);

        if(!technician) {
            throw new Error('Ténico no encontrado');
        }

        await report.update({ fk_idThecnician: technicianId});

        return;
    }

    static async reassignTechnician(reportId: number, technicianId: number) {
        const report = await Report.findByPk(reportId);

        if(!report) {
            throw new Error('Reporte no encontrado');
        }

        const technician = await Technician.findByPk(technicianId);

        if(!technician) {
            throw new Error('Ténico no encontrado');
        }

        if(technician.idTechnician === report.fk_idTechnician) {
            throw new Error('Técnico ya asignado al reporte');
        }

        await report.update({ fk_idThecnician: technicianId});

        return;
    }
}