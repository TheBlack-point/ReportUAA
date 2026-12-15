import { User, Area, Technician } from '../models/index.ts'
import { hashPassword } from '../utils/password.util.ts';

export interface NewUserData {
    idUser?: number;
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'areaManager' | 'technician' | 'reporter';
    specialty?: string;
}

export class UserManagementService {
    static async activateUser(userId: number){
        const user = await User.findByPk(userId);

        if(!user) {
            throw new Error('User not found');
        }

        await user.update({ isActive: true});

        return;
    }

    static async deactivateUser(userId: number){
        const user = await User.findByPk(userId);

        if(!user) {
            throw new Error('User not found');
        }

        await user.update({ isActive: false});

        return;
    }

    // List users without the password, with the area they are responsible of
    static async getUsers() {
        const users = await User.findAll({
            attributes: ['idUser', 'name', 'email', 'role', 'isActive'],
            include: [{ model: Area, attributes: ['idArea', 'name'] }],
            order: [['idUser', 'ASC']],
        });

        return users.map(user => user.toJSON() as object);
    }

    static async registerUser(data: NewUserData) {
        if (data.idUser !== undefined && await User.findByPk(data.idUser)) {
            throw new Error('Ya existe un usuario con ese ID');
        }

        if (await User.findOne({ where: { email: data.email } })) {
            throw new Error('Ya existe un usuario con ese correo');
        }

        const password = await hashPassword(data.password);

        const user = await User.create({
            ...(data.idUser !== undefined ? { idUser: data.idUser } : {}),
            name: data.name,
            email: data.email,
            password,
            role: data.role,
        });

        // A technician also needs its row in Technician
        if (data.role === 'technician') {
            await Technician.create({ fk_idUser: user.idUser, specialty: data.specialty });
        }

        return { idUser: user.idUser, name: user.name, email: user.email, role: user.role };
    }
}
