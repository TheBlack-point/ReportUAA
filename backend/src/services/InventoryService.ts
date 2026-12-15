import { Item, Report, Area, Location, Technician, User } from '../models/index.ts';

export class InventoryService {
  // US-012: View Items Inventory
  public static async getAllItems() {
    return await Item.findAll({
      attributes: ['uidItem', 'name', 'details'],
    });
  }

  // Consultar elemento individual (GET /inventory/:id)
  public static async getItemById(uidItem: string) {
    return await Item.findByPk(uidItem, {
      attributes: ['uidItem', 'name', 'details'],
    });
  }

  // US-013: View Reports Related to an Inventory Item
  public static async getReportsByItemId(uidItem: string) {
    const item = await Item.findByPk(uidItem, {
      attributes: ['uidItem', 'name', 'details'],
    });

    if (!item) {
      return null;
    }

    const reports = await Report.findAll({
      where: { elementCode: item.uidItem },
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
      ],
      order: [['dateCreated', 'DESC']],
    });

    return {
      item,
      totalReports: reports.length,
      reports,
    };
  }
}
