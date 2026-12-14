import type { Request, Response, NextFunction } from 'express';
import jwt, {type JwtPayload} from 'jsonwebtoken';
import { User } from '../models/index.ts';

export const auth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authorization = req.header('Authorization');

        if(!authorization || !authorization.startsWith('Bearer')) {
            return res.status(401).json({message: 'Authentication required'});
        }

        const token = authorization.split(' ')[1];

        if(!token) {
            return res.status(401).json({message: 'Authentication token required'});
        }

        const jwtSecret = process.env.JWT_SECRET;

        if (!jwtSecret) {
            return res.status(500).json({ message: 'Internal server error'});
        }

        const decoded = jwt.verify(token, jwtSecret, {
            algorithms: ['HS256']
        }) as JwtPayload;

        if (!Number.isInteger(decoded.idUser) || decoded.idUser <= 0 ) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        const user = await User.findByPk(decoded.idUser);

        if (!user || !user.isActive) {
            return res.status(401).json({ message: 'Invalid or inactive user'});
        }

        res.locals.user = {
            idUser: user.idUser,
            role: user.role
        };

        next();

    } catch (err) {
        if (err instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: 'Session expired'});
        }

        if (err instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: 'Invalid token'});
        }

        return res.status(500).json({message: 'Internal server error'});
    }
};