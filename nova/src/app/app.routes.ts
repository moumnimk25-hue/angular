import { Routes } from '@angular/router';

import { Accueil } from './accueil/accueil';
import { Taskflow } from './taskflow/taskflow';
import { Catalogue } from './catalogue/catalogue';
import { Commande } from './commande/commande';
import { PersonList } from './person-list/person-list';
import { ApiExplorer } from './api-explorer/api-explorer';

export const routes: Routes = [

  {
    path: '',
    component: Accueil
  },

  {
    path: 'taskflow',
    component: Taskflow
  },

  {
    path: 'techstore',
    component: Catalogue
  },

  {
    path: 'personnes',
    component: PersonList
  },

  {
    path: 'commande',
    component: Commande
  },

  {
    path: 'api',
    component: ApiExplorer
  },

  {
    path: '**',
    redirectTo: ''
  }

];
