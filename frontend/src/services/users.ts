import { client } from '../config/axios';

import type { ApiResult } from '../types/api';
import type { User, NewUser } from '../types/user';

import { getApiErrorMessage } from './apiError';

export const getUsers = async (): Promise<ApiResult<User[]>> => {
    try {
        const response = await client.get<User[]>('/users');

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

export const registerUser = async (user: NewUser): Promise<ApiResult<string>> => {
    try {
        const response = await client.post<{ message: string }>('/users', user);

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