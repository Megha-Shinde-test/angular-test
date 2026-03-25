import { createReducer, on } from '@ngrx/store';
import { Bookmark, DateFilter } from './bookmarks.models';
import { BookmarksActions } from './bookmarks.actions';

export interface BookmarksState {
    bookmarks: Bookmark[];
    loading: boolean;
    error: string | null;
    search: string;
    dateFilter: DateFilter;
}

export const initialState: BookmarksState = {
    bookmarks: [],
    loading: false,
    error: null,
    search: '',
    dateFilter: 'all'
};

export const bookmarksReducer = createReducer(
    initialState,

    on(BookmarksActions.load, (s) => ({ ...s, loading: true, error: null })),
    on(BookmarksActions.loadSuccess, (s, { bookmarks }) => ({
        ...s,
        loading: false,
        bookmarks: [...bookmarks].sort((a, b) =>
            (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt)
        )
    })),
    on(BookmarksActions.loadFailure, (s, { error }) => ({ ...s, loading: false, error })),

    on(BookmarksActions.createSuccess, (s, { bookmark }) => ({
        ...s,
        bookmarks: [bookmark, ...s.bookmarks].sort((a, b) =>
            (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt)
        )
    })),

    on(BookmarksActions.updateSuccess, (s, { bookmark }) => ({
        ...s,
        bookmarks: s.bookmarks
            .map(b => (b.id === bookmark.id ? bookmark : b))
            .sort((a, b) => (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt))
    })),

    on(BookmarksActions.setSearch, (s, { search }) => ({ ...s, search })),
    on(BookmarksActions.setDateFilter, (s, { filter }) => ({ ...s, dateFilter: filter }))
);