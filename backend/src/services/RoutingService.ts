import { Report, Area } from '../models/index.ts';
import { ClassificationService } from './ClassificationService.ts';

export class RoutingService {
  /*finds the responsible area of a report and saves it in fk_idArea.*/
  public static async routeReport(idReport: number) {
    const report = await Report.findByPk(idReport);
    if (!report) {
      return { ok: false, message: 'Reporte no encontrado' };
    }

    const department = ClassificationService.classify(report.issueType, report.description);
    const area = await Area.findOne({ where: { name: department } });
    if (!area) {
      return { ok: false, message: 'El área no existe' };
    }

    report.fk_idArea = area.idArea;
    await report.save();

    return { ok: true, message: `Reporte canalizado a ${area.name}`, idReport: report.idReport, area: area.name };
  }
}