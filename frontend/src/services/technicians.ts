import { client } from '../config/axios';

import type { Technician } from '../types/technician';
import type { ApiResult } from '../types/api';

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