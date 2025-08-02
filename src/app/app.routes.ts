import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuardService } from './Services/auth-guard.service';
import { CategoryComponent } from './category/category.component';
import { ProductsComponent } from './products/products.component';
import { OrdersComponent } from './orders/orders.component';
import { BillsComponent } from './bills/bills.component';
import { ManageUserComponent } from './manage-user/manage-user.component';


export const routes: Routes = [
    {
      path:"",
      component:LoginComponent
    },
    {
      path:"dashboard",
      component:DashboardComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin','user']}
    },
    {
      path:"category",
      component:CategoryComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin']}
    },
     {
      path:"product",
      component:ProductsComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin']}
    },
       {
      path:"order",
      component:OrdersComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin','user']}
    },
      {
      path:"bill",
      component:BillsComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin','user']}
    },
     {
      path:"users",
      component:ManageUserComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin','user']}
    },
    {
      path:"**",
      component:LoginComponent,
      canActivate:[AuthGuardService],
      data:{expectedRole:['admin','user']}
    },
];
