import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/authentication/authentication.component').then(
            (m) => m.AuthenticationComponent,
          ),
      },
      // {
      //   path: 'dashboard',

      // }
      {
        path: '**',
        redirectTo: '/login',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];
