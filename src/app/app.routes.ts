import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { AddContact } from './pages/add-contact/add-contact';
import { EditContact } from './pages/edit-contact/edit-contact';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: Home
  },

  {
    path: 'add-contact',
    component: AddContact
  },

  {
    path: 'edit-contact/:id',
    component: EditContact
  }

];