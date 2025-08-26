import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PurchaseComponent } from './purchase/purchase.component';
import { CustomerComponent } from './customer/customer.component';
import { ItemComponent } from './item/item.component';
import { NoteComponent } from './note/note.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {path:'login',component:LoginComponent},
  {path:'dashboard',component:DashboardComponent, canActivate: [AuthGuard]},
  {path:'purchase-billing',component:PurchaseComponent, canActivate: [AuthGuard]},
  {path: 'customer-management',component:CustomerComponent, canActivate: [AuthGuard]},
  {path: 'item-management',component:ItemComponent, canActivate: [AuthGuard]},
  {path: 'notes',component:NoteComponent, canActivate: [AuthGuard]},
  {path:'',redirectTo: 'login', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
