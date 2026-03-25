import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { BookmarksActions } from '../data-access/bookmarks.actions';
import { selectGroupedBookmarks, selectDateFilter, selectSearch } from '../data-access/bookmarks.selectors';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { AsyncPipe, CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DateFilter } from '../data-access/bookmarks.models';
import { BookmarkListComponent } from '../ui-features/bookmark-list/bookmark-list';

@Component({
  selector: 'app-list-page',
  imports: [
    CommonModule,
    AsyncPipe,
    RouterLink,
    ReactiveFormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonToggleModule,
    BookmarkListComponent
  ],
  template: `
    <mat-toolbar color="primary" class="flex gap-3">
      <span class="font-semibold">Bookmarker</span>
      <span class="flex-1"></span>
      <a mat-raised-button color="accent" routerLink="/bookmarks/new">
        <mat-icon>add</mat-icon>
        New
      </a>
    </mat-toolbar>

    <div class="p-4 max-w-5xl mx-auto grid gap-4">
      <mat-form-field appearance="outline">
        <mat-label>Search bookmarks</mat-label>
        <input matInput [formControl]="searchCtrl" placeholder="Try: ang doc, git, rxjs..." />
        <button mat-icon-button matSuffix *ngIf="(search$ | async) as s" (click)="clearSearch()" [disabled]="!s">
          <mat-icon>close</mat-icon>
        </button>
      </mat-form-field>

      <mat-button-toggle-group
        [value]="(dateFilter$ | async) ?? 'all'"
        (change)="setDateFilter($event.value)"
        aria-label="Date filter"
      >
        <mat-button-toggle value="all">All</mat-button-toggle>
        <mat-button-toggle value="today">Today</mat-button-toggle>
        <mat-button-toggle value="yesterday">Yesterday</mat-button-toggle>
        <mat-button-toggle value="older">Older</mat-button-toggle>
      </mat-button-toggle-group>

      <app-bookmark-list [groups]="groups$ | async"></app-bookmark-list>
    </div>
  `
})
export class ListPageComponent implements OnInit {
  private store = inject(Store);

  groups$ = this.store.select(selectGroupedBookmarks);
  dateFilter$ = this.store.select(selectDateFilter);
  search$ = this.store.select(selectSearch);

  searchCtrl = new FormControl('', { nonNullable: true });

  ngOnInit(): void {
    this.store.dispatch(BookmarksActions.load());

    this.searchCtrl.valueChanges
      .pipe(debounceTime(250), distinctUntilChanged())
      .subscribe(value => this.store.dispatch(BookmarksActions.setSearch({ search: value })));
  }

  setDateFilter(filter: DateFilter) {
    this.store.dispatch(BookmarksActions.setDateFilter({ filter }));
  }

  clearSearch() {
    this.searchCtrl.setValue('');
  }
}