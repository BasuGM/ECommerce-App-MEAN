import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { MyOrdersComponent } from './components/my-orders/my-orders.component';
import { ManageProductsComponent } from './components/manage-products/manage-products.component';
import { ManageUsersComponent } from './components/manage-users/manage-users.component';
import { ManageOrdersComponent } from './components/manage-orders/manage-orders.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { adminGuard } from './guards/admin.guard';
import { nonAdminGuard } from './guards/non-admin.guard';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, canActivate: [nonAdminGuard] },
  { path: 'products', component: ProductListComponent, canActivate: [authGuard, nonAdminGuard] },
  { path: 'cart', component: CartComponent, canActivate: [authGuard, nonAdminGuard] },
  { path: 'checkout', component: CheckoutComponent, canActivate: [authGuard, nonAdminGuard] },
  { path: 'my-orders', component: MyOrdersComponent, canActivate: [authGuard, nonAdminGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'manage-products', component: ManageProductsComponent, canActivate: [adminGuard] },
  { path: 'manage-users', component: ManageUsersComponent, canActivate: [adminGuard] },
  { path: 'manage-orders', component: ManageOrdersComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
