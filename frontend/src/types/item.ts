import type { Report } from './report';

export interface Item {
    uidItem: string;
    name: string;
    details: string;
}

export interface ItemReports {
    item: Item;
    totalReports: number;
    reports: Report[];
}
