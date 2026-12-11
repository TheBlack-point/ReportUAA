import { User } from '../models/index.ts'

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
}

