import { Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TicketListComponent } from './components/ticket-list/ticket-list.component';
import { CreateTicketComponent } from './components/create-ticket/create-ticket.component';
import { TicketDetailsComponent } from './components/ticket-details/ticket-details.component';

import { authGuard } from './guards/auth.guard';

import { SignupComponent } from './components/signup/signup.component';

import { SupportDashboardComponent } from './components/support-dashboard/support-dashboard.component';

import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  // Public route
  { path: 'login', component: LoginComponent },

  { path: 'signup', component: SignupComponent },

  // Protected routes
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
    data: { roles: ['EMPLOYEE'] },
  },
  {
    path: 'support-dashboard',
    component: SupportDashboardComponent,
    canActivate: [authGuard],
    data: { roles: ['SUPPORT_AGENT'] },
  },

  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [authGuard],
    data: { roles: ['ADMIN'] },
  },
  {
    path: 'tickets',
    component: TicketListComponent,
    canActivate: [authGuard],
  },

  {
    path: 'create-ticket',
    component: CreateTicketComponent,
    canActivate: [authGuard],
  },

  {
    path: 'tickets/:id',
    component: TicketDetailsComponent,
    canActivate: [authGuard],
  },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: '**', redirectTo: 'login' },
];
