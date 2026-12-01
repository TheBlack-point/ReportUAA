export interface ReassignAreaDto {
  areaId: number;
}

export function validateReassignAreaDto(body: unknown): string[] {
  const errors: string[] = [];

  if (!body || typeof body !== 'object') {
    errors.push('El cuerpo de la petición es inválido');
    return errors;
  }

  const { areaId } = body as Record<string, unknown>;

  if (!Number.isInteger(areaId) || (areaId as number) <= 0) {
    errors.push('areaId es obligatorio y debe ser un número entero mayor a 0');
  }

  return errors;
}
