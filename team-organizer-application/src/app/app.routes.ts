
import { Routes } from '@angular/router';
import { MainLayout } from './components/main-layout/main-layout';
import { TeamListComponent } from './teams/team-list/team-list-component/team-list-component';
import { Playes } from './players/playes/playes';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                redirectTo: 'teams',
                pathMatch: 'full'
            },
            {
                path: 'players',
                component: Playes
            },
            {
                path: 'teams',
                component: TeamListComponent
            }
        ]
    }
];
