
export type DateFilter = 'all' | 'today' | 'yesterday' | 'older';

export interface Bookmark {
    id: number;
    title: string;
    url: string;
    tags: string[];
    notes?: string;
    createdAt: string; // ISO
    updatedAt: string; // ISO
}
