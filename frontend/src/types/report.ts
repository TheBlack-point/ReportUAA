export interface Report {
    idReport: number;
    dateCreated: string;
    elementCode: string;
    description: string;
    issueType: string;
    priority: number;
    status: 'Pendiente' | 'En Proceso' | 'Resuelto';
    inspectionVisit: boolean;
    notes: string | null;
    fk_idReporter: number;
    fk_idLocation: number;
    fk_idArea: number;
    fk_idTechnician: number | null;
    Location?: {
        idLocation: number;
        name: string;
        building?: string;
        classroom?: string;
    };

    Technician?: {
        idTechnician: number;
        User?: {
            idUser: number;
            name: string;
        };
    } | null;

    Area?: {
        idArea: number;
        name: string;
    };

    PhotoEvidences?: {
        idPhoto: number;
        filePath: string | null;
    }[];
}