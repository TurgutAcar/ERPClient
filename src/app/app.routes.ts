import { Routes } from '@angular/router';
import { Layouts } from './components/layouts/layouts';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { inject } from '@angular/core';
import { AuthService } from './services/auth.service';
import { CustomersComponent } from './components/customers/customers.component';
import {  DepotsComponent } from './components/depots/depots.component';
import { ProductsComponent } from './components/products/products.component';
import { RecipesComponent } from './components/recipes/recipes.component';
import { RecipeDetailsComponent } from './components/recipe-details/recipe-details.component';
import { OrdersComponent } from './components/orders/orders.component';
import { RequirementsPlanningComponent } from './components/requirements-planning/requirements-planning.component';
import { InvoicesComponent } from './components/invoices/invoices.component';

export const routes: Routes = [
    {
        path:"login",
        component:Login
    },
    {
        path:"reqirements-planning/:orderId",
        component: RequirementsPlanningComponent,
        canActivate:[()=>inject(AuthService).isAuthenticated()],

    },
    {
        path:"",
        component:Layouts,
        canActivateChild:[()=>inject(AuthService).isAuthenticated()],
        children:[
            {
                path:"",
                component:Home
            },
            {
                path:"customers",
                component:CustomersComponent
            },
            {
                path:"depots",
                component:DepotsComponent
            },
            {
                path:"products",
                component:ProductsComponent
            },
             {
                path:"recipes",
                component:RecipesComponent
            },
             {
                path:"recipe-details/:id",
                component:RecipeDetailsComponent
            },
             {
                path:"orders",
                component:OrdersComponent
            },
              {
                path:"invoices/:type",
                component:InvoicesComponent
            },
             
        ]
    }



];
