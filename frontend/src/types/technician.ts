export interface Technician {
    idTechnician: number;
    fk_idUser: number;
    specialty: string;

    User?: {
        idUser: number;
        name: string;
        isActive: boolean;
    };
}