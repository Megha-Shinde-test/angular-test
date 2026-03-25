import { TestBed } from '@angular/core/testing';

import { BookmarksApi } from './bookmarks-api';

describe('BookmarksApi', () => {
  let service: BookmarksApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookmarksApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
