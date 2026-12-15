import type { Request, Response } from "express";
import { UserManagementService } from "../services/UserManagementService.ts";

export class UserController {
    public async activateUser(req: Request, res: Response) {
        try {
            const userId = Number(req.params.id);
            await UserManagementService.activateUser(userId);
            res.status(200).json({message: 'User succesfully activated'});
        } catch(err) {
            if(err instanceof Error) {
                return res.status(404).json({message: err.message});
            }

            return res.status(500).json({message: 'Internal error server'});
        }
    }

    public async deactivateUser(req: Request, res: Response) {
        try {
            const userId = Number(req.params.id);
            await UserManagementService.deactivateUser(userId);
            res.status(200).json({message: 'User succesfully deactivated'});
        } catch(err) {
            if(err instanceof Error) {
                return res.status(404).json({message: err.message});
            }

            return res.status(500).json({message: 'Internal error server'});
        }
    }
}