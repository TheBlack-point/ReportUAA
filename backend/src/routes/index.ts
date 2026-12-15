import { Router } from "express";
import { ReportsRoutes } from "./reports_routes.ts"
import { TechniciansRoutes } from "./technicians_routes.ts"
import { AreasRoutes } from "./areas_routes.ts"
import { UsersRoutes } from "./users_routes.ts";
import { AuthRoutes } from "./auth_routes.ts";
import { LocationsRoutes } from "./locations_routes.ts";
import { InventoryRoutes } from "./inventory_routes.ts";

export class AppRoutes {
    static get router(): Router {
        const router = Router();

        router.use('/auth', AuthRoutes.router);
        router.use('/reports', ReportsRoutes.router);
        router.use('/technicians', TechniciansRoutes.router);
        router.use('/areas', AreasRoutes.router);
        router.use('/users', UsersRoutes.router);
        router.use('/locations', LocationsRoutes.router);
        router.use('/inventory', InventoryRoutes.router);
        return router;
    }
}
