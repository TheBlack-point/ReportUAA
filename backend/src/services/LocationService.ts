import { Location } from '../models/index.ts';

export class LocationService {
  /*checks the location data and returns the errors found*/
  private static validate(data: any): string[] {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
      return ['El cuerpo de la petición es obligatorio'];
    }
    if (typeof data.building !== 'string' || data.building.trim() === '' || data.building.length > 100) {
      errors.push('building es obligatorio (máximo 100 caracteres)');
    }
    if (typeof data.classroom !== 'string' || data.classroom.trim() === '' || data.classroom.length > 100) {
      errors.push('classroom es obligatorio (máximo 100 caracteres)');
    }
    if (data.type !== undefined && data.type !== null && (typeof data.type !== 'string' || data.type.length > 50)) {
      errors.push('type debe ser texto (máximo 50 caracteres)');
    }

    return errors;
  }

  /*US-040: list of registered locations*/
  public static async getLocations() {
    const locations = await Location.findAll({
      order: [['building', 'ASC'], ['classroom', 'ASC']],
    });

    return locations.map((location) => location.toJSON());
  }

  /*US-038: register a new location*/
  public static async createLocation(data: any) {
    const errors = LocationService.validate(data);
    if (errors.length > 0) {
      return { ok: false, status: 400, message: 'Datos inválidos', errors };
    }

    const location = await Location.create({
      building: data.building.trim(),
      classroom: data.classroom.trim(),
      type: data.type?.trim() || null,
    });

    return { ok: true, status: 201, message: 'Ubicación registrada', idLocation: location.idLocation };
  }

  /*US-040: modify a registered location*/
  public static async updateLocation(idLocation: number, data: any) {
    const location = await Location.findByPk(idLocation);
    if (!location) {
      return { ok: false, status: 404, message: 'Ubicación no encontrada' };
    }

    const errors = LocationService.validate(data);
    if (errors.length > 0) {
      return { ok: false, status: 400, message: 'Datos inválidos', errors };
    }

    location.building = data.building.trim();
    location.classroom = data.classroom.trim();
    location.type = data.type?.trim() || null;
    await location.save();

    return { ok: true, status: 200, message: 'Ubicación actualizada', idLocation: location.idLocation };
  }
}