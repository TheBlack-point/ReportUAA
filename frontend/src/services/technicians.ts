import { client } from '../config/axios';

import type { Technician } from '../types/technician';
import type { ApiResult } from '../types/api';
import type { Report } from '../types/report';

import { getApiErrorMessage } from './apiError';

export const getTechnicians = async (): Promise<ApiResult<Technician[]>> => {
    try {
        const response = await client.get<Technician[]>('/technicians');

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

export const getAssignedReports = async (technicianId: number): Promise<ApiResult<Report[]>> => {
    try {
        const response = await client.get<{ message: string; reports: Report[] }>(
            `/technicians/${technicianId}/reports`
        );

        return {
            success: true,
            data: response.data.reports
        };

    } catch (err) {
        return {
            success: false,
            message: getApiErrorMessage(err)
        };
    }
};