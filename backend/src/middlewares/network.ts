import type { Request, Response, NextFunction } from 'express';

// Simulates the university network: only IPs that start with one of the
// values in ALLOWED_NETWORK (comma separated) can continue
export const allowedNetwork = (req: Request, res: Response, next: NextFunction) => {
    const allowed = (process.env['ALLOWED_NETWORK'] ?? '127.0.0.1,::1')
        .split(',')
        .map(value => value.trim())
        .filter(value => value !== '');

    // IPv4 addresses can come as ::ffff:127.0.0.1
    const ip = (req.ip ?? '').replace('::ffff:', '');

    if (!allowed.some(prefix => ip.startsWith(prefix))) {
        return res.status(403).json({ message: 'Solo disponible desde la red de la universidad' });
    }

    next();
};
