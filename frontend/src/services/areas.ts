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