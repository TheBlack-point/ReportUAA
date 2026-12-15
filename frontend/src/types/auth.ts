export interface LoginCredentials {
    idUser: number;
    password: string;
}

export interface AuthUser {
    idUser: number;
    name: string;
    role: 'admin' | 'areaManager' | 'technician' | 'reporter';
    areaId: number | null;
    technicianId: number | null;
    reporterId?: number | null;
}

export interface LoginResponse {
    message: string;
    token: string;
    user: AuthUser;
}