import type { Request, Response, NextFunction } from 'express';

// Use after auth: only lets the listed roles continue
export const requireRole = (...roles: string[]) => {
    return (_req: Request, res: Response, next: NextFunction) => {
        const role = res.locals.user?.role;

        if (!role || !roles.includes(role)) {
            return res.status(403).json({ message: 'Acceso denegado' });
        }

        next();
    };
};
