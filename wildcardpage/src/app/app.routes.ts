import { Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { AboutComponent } from './components/about-component/about-component';
import { ContactusComponent } from './components/contactus-component/contactus-component';
import { PageNotFoundComponent } from './components/page-not-found-component/page-not-found-component';
import { OutletComponent } from './components/outlet-component/outlet-component';

export const routes: Routes = [

    {
        path : '',
        component : OutletComponent,
        children : [
            { path : '', component : HomeComponent},
            { path : 'home', component : HomeComponent},
            { path : 'about', component : AboutComponent},
            { path : 'contact', component : ContactusComponent},
        ]
    },
    {
        path : '**',
        component : PageNotFoundComponent
    }
];
