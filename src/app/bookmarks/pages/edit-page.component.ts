import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { MatToolbarModule } from '@angular/material/toolbar';
import { selectBookmarks } from '../data-access/bookmarks.selectors';
import { BookmarksActions } from '../data-access/bookmarks.actions';
import { map } from 'rxjs';
import { BookmarkFormComponent } from '../ui-features/bookmark-form/bookmark-form';
import { AsyncPipe } from '@angular/common';

@Component({
    standalone: true,
    imports: [AsyncPipe, MatToolbarModule, BookmarkFormComponent],
    template: `
    <mat-toolbar color="primary">Edit Bookmark</mat-toolbar>
    <div class="p-4 max-w-3xl mx-auto">
      <app-bookmark-form
        [value]="bookmark$ | async"
        (save)="onSave($event)"
        (cancel)="router.navigateByUrl('/bookmarks')"
      ></app-bookmark-form>
    </div>
  `
})
export class EditPageComponent implements OnInit {
    private store = inject(Store);
    private route = inject(ActivatedRoute);
    router = inject(Router);

    id = Number(this.route.snapshot.paramMap.get('id'));

    bookmark$ = this.store.select(selectBookmarks).pipe(
        map(list => list.find(b => b.id === this.id) ?? null)
    );

    ngOnInit(): void {
        // If user refreshes on edit route, store might be empty
        this.store.dispatch(BookmarksActions.load());
    }

    onSave(formValue: { title: string; url: string; tags: string[]; notes?: string }) {
        console.log("===", this.route.snapshot.paramMap.get('id'))
        this.store.dispatch(
            BookmarksActions.update({
                id: this.id,
                changes: {
                    ...formValue,
                    updatedAt: new Date().toISOString()
                }
            })
        );
    }
}