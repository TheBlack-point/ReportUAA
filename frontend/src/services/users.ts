import { client } from '../config/axios';

import type { ApiResult } from '../types/api';

import { getApiErrorMessage } from './apiError';

//TODO: no backend endpoint to list users yet (GET /users) or to register an area manager

export const activateUser = async (userId: number): Promise<ApiResult<string>> => {
    try {
        const response = await client.put<{ message: string }>(`/users/${userId}/activation`);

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

export const deactivateUser = async (userId: number): Promise<ApiResult<string>> => {
    try {
        const response = await client.delete<{ message: string }>(`/users/${userId}/activation`);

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