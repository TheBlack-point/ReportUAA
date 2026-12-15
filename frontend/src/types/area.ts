export interface Area {
    idArea: number;
    name: string;
    fk_idResponsible?: number | null;
    responsible?: {
        idUser: number;
        name: string;
        email: string;
        isActive: boolean;
    } | null;
}
