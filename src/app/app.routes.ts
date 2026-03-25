import { Routes } from '@angular/router';
import { ListPageComponent } from './bookmarks/pages/list-page.component';
import { CreatePageComponent } from './bookmarks/pages/create-page.component';
import { EditPageComponent } from './bookmarks/pages/edit-page.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'bookmarks' },
    { path: 'bookmarks', component: ListPageComponent },
    { path: 'bookmarks/new', component: CreatePageComponent },
    { path: 'bookmarks/:id/edit', component: EditPageComponent },
    { path: '**', redirectTo: 'bookmarks' }
];