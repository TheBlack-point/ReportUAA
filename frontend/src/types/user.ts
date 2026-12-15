export interface User {
    idUser: number;
    name: string;
    email: string;
    role: 'admin' | 'areaManager' | 'technician' | 'reporter';
    isActive: boolean;
    Area?: {
        idArea: number;
        name: string;
    } | null;
}

export interface NewUser {
    idUser?: number;
    name: string;
    email: string;
    password: string;
    role: 'areaManager' | 'technician';
    specialty?: string;
}
