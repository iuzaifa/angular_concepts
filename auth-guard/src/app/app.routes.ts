import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { authGuard } from './guard/auth-guard';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { Profile } from './components/profile/profile';
import { unsavedChangesGuard } from './guard/unsaved-changes-guard';

export const routes: Routes = [
    {
        path: 'login',
        component: Login,
    },
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard],
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
    },
    {
        path : 'profile',
        component : Profile,
        canDeactivate : [unsavedChangesGuard]
    },
    {
        path: '**',
        component : PageNotFound
    }
];
