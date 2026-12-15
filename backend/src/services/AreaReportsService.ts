import { Report, Location, Area, Technician, User, PhotoEvidence } from '../models/index.ts';

export class AreaReportsService {
    static async getReportsByArea(areaId: number) {
        const area = await Area.findByPk(areaId);

        if (!area) {
            throw new Error('Area not found');
        }

        const reports = await Report.findAll({
            where: {
                fk_idArea: areaId
            },
            include: [
                {
                    model: Location,
                },
                {
                    model: Technician,
                    include: [
                        {
                            model: User,
                            attributes: ['idUser', 'name']
                        }
                    ]
                },
                {
                    model: Area,
                    attributes: ['idArea', 'name']
                },
                {
                    model: PhotoEvidence,
                    attributes: ['idPhoto', 'filePath']
                }
            ]
        });

        return reports;
    }
}