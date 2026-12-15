import { Report, Area, Location, Technician, User, PhotoEvidence } from '../models/index.ts';

export class ReportTrackingService {
  // US-008: View Report Progress and Observations
  public static async getReportProgress(reportId: number) {
    const report = await Report.findByPk(reportId, {
      attributes: [
        'idReport',
        'dateCreated',
        'elementCode',
        'description',
        'issueType',
        'priority',
        'status',
        'inspectionVisit',
        'notes',
        'fk_idArea',
        'fk_idLocation',
        'fk_idTechnician',
      ],
      include: [
        {
          model: Area,
          attributes: ['idArea', 'name'],
        },
        {
          model: Location,
          attributes: ['idLocation', 'building', 'classroom', 'type'],
        },
        {
          model: Technician,
          include: [
            {
              model: User,
              attributes: ['idUser', 'name', 'email'],
            },
          ],
        },
        {
          model: PhotoEvidence,
          attributes: ['idPhoto', 'filePath', 'uploadedDate'],
        },
      ],
    });

    if (!report) {
      return null;
    }

    return {
      idReport: report.idReport,
      dateCreated: report.dateCreated,
      elementCode: report.elementCode,
      issueType: report.issueType,
      description: report.description,
      priority: report.priority,
      status: report.status,
      inspectionVisit: report.inspectionVisit,
      observations: report.notes ?? 'Sin observaciones registradas',
      area: report.get('Area') ?? null,
      location: report.get('Location') ?? null,
      technician: report.get('Technician') ?? null,
      photoEvidence: report.get('PhotoEvidences') ?? [],
    };
  }
}
