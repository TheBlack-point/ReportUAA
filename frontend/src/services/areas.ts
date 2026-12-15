import { client } from '../config/axios';
import type { Area } from '../types/area';
import type { ApiResult } from '../types/api';
import { getApiErrorMessage } from './apiError';

export const getAreas = async (): Promise<ApiResult<Area[]>> => {
    try {
        const response = await client.get<Area[]>('/areas');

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
export const registerArea = async (name: string): Promise<ApiResult<Area>> => {
    try {
        const response = await client.post<Area>('/areas', { name });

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

export const setAreaResponsible = async (areaId: number, userId: number): Promise<ApiResult<string>> => {
    try {
        const response = await client.patch<{ message: string }>(
            `/areas/${areaId}/responsible`,
            { userId }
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
