import { client } from '../config/axios';
import type { ApiResult } from '../types/api';
import type { LoginCredentials, LoginResponse } from '../types/auth';
import { getApiErrorMessage } from './apiError';

export const reporterLogin = async (idUser: number): Promise<ApiResult<LoginResponse>> => {
    try {
        const response = await client.post<LoginResponse>(
            '/auth/reporter',
            { idUser }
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

export const login = async (credentials: LoginCredentials): Promise<ApiResult<LoginResponse>> => {
    try {
        const response = await client.post<LoginResponse>(
            '/auth/login',
            credentials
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