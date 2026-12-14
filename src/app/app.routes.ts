import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/dashboard').then((module) => module.Dashboard),
  },
  {
    path: 'learning/:level',
    loadComponent: () =>
      import('./features/learning/learning-page').then(
        (module) => module.LearningPage,
      ),
  },
  { path: '**', redirectTo: '' },
];
