import { client } from '../config/axios';

import type { Location, LocationInput } from '../types/location';
import type { ApiResult } from '../types/api';

import { getApiErrorMessage } from './apiError';

export const getLocations = async (): Promise<ApiResult<Location[]>> => {
    try {
        const response = await client.get<Location[]>('/locations');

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

export const createLocation = async (location: LocationInput): Promise<ApiResult<string>> => {
    try {
        const response = await client.post<{ message: string }>('/locations', location);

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

export const updateLocation = async (locationId: number, location: LocationInput): Promise<ApiResult<string>> => {
    try {
        const response = await client.put<{ message: string }>(`/locations/${locationId}`, location);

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
