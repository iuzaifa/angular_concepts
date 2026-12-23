import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { Product } from './components/product/product';
import { Page404 } from './components/page404/page404';

export const routes: Routes = [


    {path : 'login', component : Login},
    {path : '',  component : Login },
    {path : 'dashboard',  component : Dashboard },
    {path : 'product/:id' , component : Product},
    {path : '**', component : Page404}
];
