import { client } from '../config/axios';

import type { Item, ItemReports } from '../types/item';
import type { ApiResult } from '../types/api';

import { getApiErrorMessage } from './apiError';

export const getInventory = async (): Promise<ApiResult<Item[]>> => {
    try {
        const response = await client.get<Item[]>('/inventory');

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

export const getItemReports = async (uidItem: string): Promise<ApiResult<ItemReports>> => {
    try {
        const response = await client.get<ItemReports>(`/inventory/${encodeURIComponent(uidItem)}/reports`);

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
