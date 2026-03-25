import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { BookmarksActions } from '../data-access/bookmarks.actions';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { BookmarkFormComponent } from '../ui-features/bookmark-form/bookmark-form';

@Component({
  standalone: true,
  imports: [MatToolbarModule, BookmarkFormComponent],
  template: `
    <mat-toolbar color="primary">Create Bookmark</mat-toolbar>
    <div class="p-4 max-w-3xl mx-auto">
      <app-bookmark-form
        (save)="onSave($event)"
        (cancel)="router.navigateByUrl('/bookmarks')"
      ></app-bookmark-form>
    </div>
  `
})
export class CreatePageComponent {
  private store = inject(Store);
  router = inject(Router);

  onSave(formValue: { title: string; url: string; tags: string[]; notes?: string }) {
    console.log("formValue", formValue)
    const now = new Date().toISOString();
    this.store.dispatch(
      BookmarksActions.create({
        bookmark: {
          ...formValue,
          createdAt: now,
          updatedAt: now
        }
      })
    );
    debugger
  }
}