import { createSelector } from '@ngrx/store';
import { bookmarksFeature } from './bookmarks.feature';
import { fuzzyScore } from '../../core/utils/fuzzy';
import { getDateBucket } from '../../core/utils/date';

export const selectBookmarks = createSelector(
    bookmarksFeature.selectBookmarksState,
    s => s.bookmarks
);

export const selectSearch = bookmarksFeature.selectSearch;
export const selectDateFilter = bookmarksFeature.selectDateFilter;
export const selectLoading = bookmarksFeature.selectLoading;
export const selectError = bookmarksFeature.selectError;

export const selectFilteredBookmarks = createSelector(
    selectBookmarks,
    selectSearch,
    selectDateFilter,
    (bookmarks, search, dateFilter) => {
        const q = (search ?? '').trim();

        return bookmarks
            .filter(b => {
                if (dateFilter === 'all') return true;
                const bucket = getDateBucket(b.updatedAt ?? b.createdAt);
                return bucket === dateFilter;
            })
            .filter(b => {
                if (!q) return true;
                const hay = `${b.title} ${b.url} ${(b.tags ?? []).join(' ')} ${b.notes ?? ''}`;
                return fuzzyScore(q, hay) > 0;
            });
    }
);

export const selectGroupedBookmarks = createSelector(
    selectFilteredBookmarks,
    (bookmarks) => {
        const groups = {
            today: [] as typeof bookmarks,
            yesterday: [] as typeof bookmarks,
            older: [] as typeof bookmarks
        };

        for (const b of bookmarks) {
            const bucket = getDateBucket(b.updatedAt ?? b.createdAt);
            groups[bucket].push(b);
        }

        return groups;
    }
);

export const selectBookmarkById = (id: number) =>
    createSelector(selectBookmarks, (list) => list.find(b => b.id === id) ?? null);