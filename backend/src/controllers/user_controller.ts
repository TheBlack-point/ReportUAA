import type { Request, Response } from "express";
import { UserManagementService } from "../services/UserManagementService.ts";

export class UserController {
    public async activateUser(req: Request, res: Response) {
        try {
            const userId = Number(req.params.id);
            await UserManagementService.activateUser(userId);
            res.status(200).json({message: 'Usuario activado con éxito'});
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
            res.status(200).json({message: 'Usuario desactivado con éxito'});
        } catch(err) {
            if(err instanceof Error) {
                return res.status(404).json({message: err.message});
            }

            return res.status(500).json({message: 'Internal error server'});
        }
    }

    public async getUsers(_req: Request, res: Response) {
        try {
            if (res.locals.user?.role !== 'admin') {
                return res.status(403).json({message: 'Acceso denegado'});
            }

            const users = await UserManagementService.getUsers();
            return res.status(200).json(users);
        } catch(err) {
            console.error(err);
            return res.status(500).json({message: 'Error al obtener los usuarios'});
        }
    }

    public async registerUser(req: Request, res: Response) {
        try {
            const { idUser, name, email, password, role, specialty } = req.body ?? {};
            const currentRole = res.locals.user?.role;

            // Admin registers area managers and technicians, an area manager only technicians
            const canRegister =
                (currentRole === 'admin' && (role === 'areaManager' || role === 'technician')) ||
                (currentRole === 'areaManager' && role === 'technician');

            if (!canRegister) {
                return res.status(403).json({message: 'Acceso denegado'});
            }

            if (idUser !== undefined && (!Number.isInteger(idUser) || idUser <= 0)) {
                return res.status(400).json({message: 'idUser debe ser un número entero mayor a 0'});
            }
            if (typeof name !== 'string' || name.trim() === '' || name.length > 100) {
                return res.status(400).json({message: 'name es obligatorio (máximo 100 caracteres)'});
            }
            if (typeof email !== 'string' || !email.includes('@') || email.length > 150) {
                return res.status(400).json({message: 'email no es válido'});
            }
            if (typeof password !== 'string' || password.length < 8) {
                return res.status(400).json({message: 'password debe tener al menos 8 caracteres'});
            }
            if (role === 'technician' && (typeof specialty !== 'string' || specialty.trim() === '')) {
                return res.status(400).json({message: 'specialty es obligatoria para un técnico'});
            }

            const user = await UserManagementService.registerUser({
                idUser,
                name: name.trim(),
                email: email.trim(),
                password,
                role,
                specialty: specialty?.trim(),
            });

            return res.status(201).json({message: 'Usuario registrado correctamente', user});
        } catch(err) {
            if(err instanceof Error && err.message.startsWith('Ya existe')) {
                return res.status(409).json({message: err.message});
            }

            console.error(err);
            return res.status(500).json({message: 'No se pudo registrar el usuario'});
        }
    }
}
