import { createFeature } from '@ngrx/store';
import { bookmarksReducer } from './bookmarks.reducer';

export const bookmarksFeature = createFeature({
    name: 'bookmarks',
    reducer: bookmarksReducer
});