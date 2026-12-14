import { User, Area } from '../models/index.ts';
import { comparePassword } from '../utils/password.util.ts';

export class AuthService {

    static async login(idUser: number, password: string) {

        const user = await User.findByPk(idUser);

        if (!user || !user.isActive || !user.password) {
            throw new Error('Credenciales incorrectas');
        }

        const validPassword = await comparePassword(
            password,
            user.password
        );

        if (!validPassword) {
            throw new Error('Credenciales incorrectas');
        }

        let areaId: number | null = null;

        if (user.role === 'areaManager') {

            const area = await Area.findOne({
                where: {
                    fk_idResponsible: user.idUser
                }
            });

            if (!area) {
                throw new Error('El responsable no tiene un área asignada');
            }

            areaId = area.idArea;
        }

        return {
            idUser: user.idUser,
            name: user.name,
            role: user.role,
            areaId
        };
    }
}