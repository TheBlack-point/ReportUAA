import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { AuthService } from '../services/AuthService.ts';

export class AuthController {

    public async login(req: Request, res: Response) {
        try {
            const { idUser, password } = req.body;

            if (!Number.isInteger(idUser) || idUser < 100000 || idUser > 999999 || typeof password !== 'string' || password.trim() === '') {
                return res.status(400).json({ message: 'Invalid credentials format' });
            }

            const user = await AuthService.login(idUser, password);

            const jwtSecret = process.env.JWT_SECRET;

            if (!jwtSecret) {
                return res.status(500).json({ message: 'Internal server error' });
            }

            const token = jwt.sign(
                {
                    idUser: user.idUser,
                    role: user.role
                },
                jwtSecret,
                {
                    expiresIn: '1h'
                }
            );

            return res.status(200).json({
                message: 'Login successful',
                token,
                user
            });

        } catch (err) {

            if (
                err instanceof Error &&
                err.message === 'Credenciales incorrectas'
            ) {
                return res.status(401).json({
                    message: 'Invalid credentials'
                });
            }

            if (
                err instanceof Error &&
                err.message === 'El responsable no tiene un área asignada'
            ) {
                return res.status(403).json({
                    message: 'User has no assigned area'
                });
            }

            return res.status(500).json({
                message: 'Internal server error'
            });
        }
    }

    public async reporterLogin(req: Request, res: Response) {
        try {
            const { idUser } = req.body ?? {};

            if (!Number.isInteger(idUser) || idUser < 100000 || idUser > 999999) {
                return res.status(400).json({ message: 'Invalid credentials format' });
            }

            const user = await AuthService.reporterLogin(idUser);

            const jwtSecret = process.env.JWT_SECRET;

            if (!jwtSecret) {
                return res.status(500).json({ message: 'Internal server error' });
            }

            const token = jwt.sign(
                {
                    idUser: user.idUser,
                    role: user.role
                },
                jwtSecret,
                {
                    expiresIn: '1h'
                }
            );

            return res.status(200).json({
                message: 'Login successful',
                token,
                user
            });

        } catch (err) {
            if (err instanceof Error && err.message === 'Credenciales incorrectas') {
                return res.status(401).json({ message: 'ID de reportante no válido' });
            }

            return res.status(500).json({ message: 'Internal server error' });
        }
    }
}
