import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Bookmark } from '../../data-access/bookmarks.models';
import { RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

type Groups = Record<'today' | 'yesterday' | 'older', Bookmark[]>;

@Component({
  selector: 'app-bookmark-list',
  imports: [CommonModule, RouterLink, MatCardModule, MatChipsModule, MatIconModule, MatButtonModule],
  templateUrl: `./bookmark-list.html`,
  styleUrl: `./bookmark-list.scss`

})
export class BookmarkListComponent {
  @Input() groups: Groups | null = null;

  keys: Array<keyof Groups> = ['today', 'yesterday', 'older'];
}