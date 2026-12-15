import { Area, User } from '../models/index.ts';

export class AreaService {
  //US-030: register an area
  public static async registerArea(name: string) {
    const cleanName = name.trim();

    const exists = await Area.findOne({ where: { name: cleanName } });
    if (exists) {
      return { ok: false, status: 409, message: 'Ya existe un área con ese nombre' };
    }

    const area = await Area.create({ name: cleanName });
    return { ok: true, status: 201, area: area.toJSON() };
  }

  //US-030: set the user responsible of an area
  public static async setResponsible(idArea: number, idUser: number) {
    const area = await Area.findByPk(idArea);
    if (!area) {
      return { ok: false, status: 404, message: 'El área no existe' };
    }

    const user = await User.findByPk(idUser);
    if (!user) {
      return { ok: false, status: 404, message: 'El usuario no existe' };
    }

    if (!user.isActive) {
      return { ok: false, status: 400, message: 'El usuario está desactivado' };
    }

    if (user.role !== 'areaManager') {
      return { ok: false, status: 400, message: 'El usuario no tiene el rol de responsable de área' };
    }

    if (area.fk_idResponsible === user.idUser) {
      return { ok: false, status: 400, message: 'El usuario ya es responsable de esa área' };
    }

    //fk_idResponsible is unique, a user can only be responsible of one area
    const otherArea = await Area.findOne({ where: { fk_idResponsible: user.idUser } });
    if (otherArea) {
      return { ok: false, status: 409, message: `El usuario ya es responsable del área ${otherArea.name}` };
    }

    await area.update({ fk_idResponsible: user.idUser });

    return {
      ok: true,
      status: 200,
      message: 'Responsable asignado correctamente',
      area: {
        idArea: area.idArea,
        name: area.name,
        responsible: { idUser: user.idUser, name: user.name, email: user.email },
      },
    };
  }

  //US-031: areas with their responsible
  public static async getAreasWithResponsible(): Promise<object[]> {
    return Area.findAll({
      attributes: ['idArea', 'name', 'fk_idResponsible'],
      include: [{ model: User, as: 'responsible', attributes: ['idUser', 'name', 'email', 'isActive'] }],
      order: [['name', 'ASC']],
    });
  }
}
