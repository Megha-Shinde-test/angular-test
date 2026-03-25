import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Bookmark } from '../../data-access/bookmarks.models';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-bookmark-form',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: `./bookmark-form.html`,
  styleUrl: `./bookmark-form.scss`
})
export class BookmarkFormComponent {
  @Input() set value(b: Partial<Bookmark> | null) {
    if (!b) return;
    this.form.patchValue({
      title: b.title ?? '',
      url: b.url ?? '',
      tags: (b.tags ?? []).join(', '),
      notes: b.notes ?? ''
    });
  }

  @Output() save = new EventEmitter<{ title: string; url: string; tags: string[]; notes?: string }>();
  @Output() cancel = new EventEmitter<void>();

  private fb = new FormBuilder();

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    url: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]],
    tags: [''],
    notes: ['']
  });

  submit() {
    const v = this.form.getRawValue();
    this.save.emit({
      title: v.title.trim(),
      url: v.url.trim(),
      tags: v.tags.split(',').map(t => t.trim()).filter(Boolean),
      notes: v.notes?.trim() || undefined
    });
  }
}