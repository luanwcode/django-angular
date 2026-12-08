import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { List } from './list/list';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [{
    path:'login',
    component: Login,
},

{
    path:'register',
    component: Register,
},

{
    path:'list',
    component: List,
    canActivate: [authGuard],
}
];
