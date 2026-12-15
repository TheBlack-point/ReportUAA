import { client } from '../config/axios';

import type { Report } from '../types/report';
import type { ApiResult } from '../types/api';

import { getApiErrorMessage } from './apiError';

export const getReportsByArea = async ( areaId: number ): Promise<ApiResult<Report[]>> => {

    try {
        const response = await client.get<Report[]>(
            `/reports/area/${areaId}`
        );

        return {
            success: true,
            data: response.data
        };

    } catch (err) {

        return {
            success: false,
            message: getApiErrorMessage(err)
        };

    }
};

export const assignTechnician = async (
    reportId: number,
    technicianId: number
): Promise<ApiResult<string>> => {
    try {
        const response = await client.put<{ message: string }>(
            `/reports/${reportId}/technician`,
            { technicianId }
        );

        return {
            success: true,
            data: response.data.message
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};


export const reassignTechnician = async ( reportId: number, technicianId: number): Promise<ApiResult<string>> => {
    try {
            const response = await client.patch<{ message: string }>(
                `/reports/${reportId}/technician`,
                { technicianId }
            );

            return {
                success: true,
                data: response.data.message
            };

        } catch (err) {
            return {
                success: false,
                message: getApiErrorMessage(err)
            };
        }
};

export const reassignArea = async (reportId: number, areaId: number): Promise<ApiResult<string>> => {
    try {
        const response = await client.patch<{ message: string }>(
            `/reports/${reportId}/area`,
            { areaId }
        );

        return {
            success: true,
            data: response.data.message
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export const startService = async (reportId: number): Promise<ApiResult<string>> => {
    try {
        const response = await client.patch<{ message: string }>(
            `/reports/${reportId}/service`
        );

        return {
            success: true,
            data: response.data.message
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export interface NewReportData {
    elementCode: string;
    description: string;
    issueType: string;
    fk_idLocation: number;
}

export const createReport = async (data: NewReportData): Promise<ApiResult<Report>> => {
    try {
        const response = await client.post<Report>('/reports', data);

        return {
            success: true,
            data: response.data
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export const uploadEvidence = async (reportId: number, photos: File[]): Promise<ApiResult<string>> => {
    try {
        const formData = new FormData();
        photos.forEach(photo => formData.append('photos', photo));

        // uploads take longer than the default timeout
        const response = await client.post<{ message: string }>(
            `/reports/${reportId}/evidence`,
            formData,
            { timeout: 15000 }
        );

        return {
            success: true,
            data: response.data.message
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export const resolveReport = async (reportId: number): Promise<ApiResult<string>> => {
    try {
        const response = await client.patch<{ message: string }>(
            `/reports/${reportId}/resolve`
        );

        return {
            success: true,
            data: response.data.message
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export const getReportsCount = async (): Promise<ApiResult<number>> => {
    try {
        const response = await client.get<{ total: number }>('/reports/count');

        return {
            success: true,
            data: response.data.total
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export const registerObservation = async (reportId: number, notes: string): Promise<ApiResult<string>> => {
    try {
        const response = await client.patch<{ message: string }>(
            `/reports/${reportId}/observations`,
            { notes }
        );

        return {
            success: true,
            data: response.data.message
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};

export const getReportDetails = async (reportId: number): Promise<ApiResult<Report>> => {
    try {
        const response = await client.get<Report>(
            `/reports/${reportId}/details`
        );

        return {
            success: true,
            data: response.data
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};