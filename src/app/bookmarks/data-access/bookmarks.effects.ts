import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { BookmarksApi } from '../../core/services/bookmarks-api';
import { BookmarksActions } from './bookmarks.actions';
import { catchError, map, mergeMap, of, tap } from 'rxjs';

@Injectable()
export class BookmarksEffects {
    private actions$ = inject(Actions);
    private api = inject(BookmarksApi);
    private router = inject(Router);

    load$ = createEffect(() =>
        this.actions$.pipe(
            ofType(BookmarksActions.load),
            mergeMap(() =>
                this.api.getAll().pipe(
                    map(bookmarks => BookmarksActions.loadSuccess({ bookmarks })),
                    catchError(err => of(BookmarksActions.loadFailure({ error: String(err?.message ?? err) })))
                )
            )
        )
    );

    create$ = createEffect(() =>
        this.actions$.pipe(
            ofType(BookmarksActions.create),
            mergeMap(({ bookmark }) =>
                this.api.create(bookmark).pipe(
                    map(created => BookmarksActions.createSuccess({ bookmark: created })),
                    catchError(err => of(BookmarksActions.createFailure({ error: String(err?.message ?? err) })))
                )
            )
        )
    );

    update$ = createEffect(() =>
        this.actions$.pipe(
            ofType(BookmarksActions.update),
            mergeMap(({ id, changes }) =>
                this.api.update(id, changes).pipe(
                    map(updated => BookmarksActions.updateSuccess({ bookmark: updated })),
                    catchError(err => of(BookmarksActions.updateFailure({ error: String(err?.message ?? err) })))
                )
            )
        )
    );

    redirectAfterWrite$ = createEffect(
        () =>
            this.actions$.pipe(
                ofType(BookmarksActions.createSuccess, BookmarksActions.updateSuccess),
                tap(() => this.router.navigateByUrl('/bookmarks'))
            ),
        { dispatch: false }
    );
}