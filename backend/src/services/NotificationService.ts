import { Report, Area, Notification } from '../models/index.ts';

export class NotificationService {
  //US-006: notify the responsible of the area assigned to a report
  public static async notifyArea(idReport: number) {
    const report = await Report.findByPk(idReport);
    if (!report) {
      return { ok: false, status: 404, message: 'Reporte no encontrado' };
    }

    const area = await Area.findByPk(report.fk_idArea);
    if (!area) {
      return { ok: false, status: 404, message: 'El área no existe' };
    }

    if (!area.fk_idResponsible) {
      return { ok: false, status: 400, message: 'El área no tiene un responsable asignado' };
    }

    const alreadyNotified = await Notification.findOne({
      where: { fk_idReport: report.idReport, fk_idArea: area.idArea },
    });
    if (alreadyNotified) {
      return { ok: false, status: 409, message: 'El área ya fue notificada de este reporte' };
    }

    const notification = await Notification.create({
      message: `Nuevo reporte #${report.idReport} asignado al área ${area.name}`,
      fk_idReport: report.idReport,
      fk_idArea: area.idArea,
      fk_idResponsible: area.fk_idResponsible,
    });

    return { ok: true, status: 201, message: 'Área notificada correctamente', notification: notification.toJSON() };
  }
}
