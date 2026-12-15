import { User, Area, Technician, Reporter } from '../models/index.ts';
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

        let technicianId: number | null = null;

        if (user.role === 'technician') {
            const technician = await Technician.findOne({
                where: {
                    fk_idUser: user.idUser
                }
            });

            if (!technician) {
                throw new Error('El usuario no tiene un técnico asociado');
            }

            technicianId = technician.idTechnician;
        }

        return {
            idUser: user.idUser,
            name: user.name,
            role: user.role,
            areaId,
            technicianId,
            reporterId: null
        };
    }

    // Reporters only use their ID (the network check is done in the route)
    static async reporterLogin(idUser: number) {

        const user = await User.findByPk(idUser);

        if (!user || !user.isActive || user.role !== 'reporter') {
            throw new Error('Credenciales incorrectas');
        }

        const reporter = await Reporter.findOne({
            where: {
                fk_idUser: user.idUser
            }
        });

        if (!reporter) {
            throw new Error('Credenciales incorrectas');
        }

        return {
            idUser: user.idUser,
            name: user.name,
            role: user.role,
            areaId: null,
            technicianId: null,
            reporterId: reporter.idReporter
        };
    }
}