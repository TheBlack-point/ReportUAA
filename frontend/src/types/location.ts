export interface Location {
    idLocation: number;
    building: string;
    classroom: string;
    type: string | null;
}

export interface LocationInput {
    building: string;
    classroom: string;
    type?: string | null;
}