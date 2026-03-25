import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Bookmark, DateFilter } from './bookmarks.models';

export const BookmarksActions = createActionGroup({
    source: 'Bookmarks',
    events: {
        'Load': emptyProps(),
        'Load Success': props<{ bookmarks: Bookmark[] }>(),
        'Load Failure': props<{ error: string }>(),

        'Create': props<{ bookmark: Omit<Bookmark, 'id'> }>(),
        'Create Success': props<{ bookmark: Bookmark }>(),
        'Create Failure': props<{ error: string }>(),

        'Update': props<{ id: number; changes: Partial<Bookmark> }>(),
        'Update Success': props<{ bookmark: Bookmark }>(),
        'Update Failure': props<{ error: string }>(),

        'Set Search': props<{ search: string }>(),
        'Set Date Filter': props<{ filter: DateFilter }>(),
    }
});